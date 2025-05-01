import NetInfo from '@react-native-community/netinfo';
import {isIOS} from '@utils';
import {AppState, AppStateStatus} from 'react-native';
import RNFS from 'react-native-fs';
import {Photo, PhotoQueueService} from './PhotoQueueService';
import {performDeleteRequest, performPostRequest} from './apiClient';
import {API_ENDPOINTS} from './apiEndPoints';

class PhotoUploadService {
  private static instance: PhotoUploadService | null = null;
  private static intervalId: NodeJS.Timeout | null = null;
  private static readonly CHECK_INTERVAL: number = 1 * 60 * 1000; // Updated to 1 minutes as per comment
  private static isProcessing: boolean = false;
  private static readonly MAX_RETRIES: number = 3; // Max retries for failed uploads

  private appState: AppStateStatus;

  private constructor() {
    this.appState = AppState.currentState;
    this.initializeAppStateListener();
  }

  public static getInstance(): PhotoUploadService {
    if (!PhotoUploadService.instance) {
      PhotoUploadService.instance = new PhotoUploadService();
    }
    return PhotoUploadService.instance;
  }

  private initializeAppStateListener(): void {
    AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      this.appState = nextAppState;
      if (nextAppState === 'active' || nextAppState === 'background') {
        this.start();
      } else {
        this.stop();
      }
    });
  }

  private async isConnected(): Promise<boolean> {
    const state = await NetInfo.fetch();
    return Boolean(state.isConnected && state.isInternetReachable);
  }

  private async createFormData(
    photo: Photo,
    taskId: string,
  ): Promise<FormData> {
    const {url, category, label} = photo;
    const uri = !isIOS() ? url : url.replace('file://', '');

    // Verify file existence
    const fileExists = await RNFS.exists(uri);
    if (!fileExists) {
      //? delete from queue
      await PhotoQueueService.clearQueueItem(taskId, url);
      throw new Error('FILE_NOT_FOUND');
    }

    const formData = new FormData();
    formData.append('photos', {
      uri,
      type: 'image/jpeg',
      name: `${label}.jpg`,
    } as any);
    formData.append('labels', category);
    formData.append('part_labels', label);

    return formData;
  }

  private async uploadPhoto(taskId: string, photo: Photo): Promise<boolean> {
    let retries = 0;
    while (retries < PhotoUploadService.MAX_RETRIES) {
      try {
        const formData = await this.createFormData(photo, taskId);
        await performPostRequest({
          url: API_ENDPOINTS.POST_JOB_PHOTOS(taskId),
          payload: formData,
          headers: {'Content-Type': 'multipart/form-data'},
        });
        console.log(`Photo uploaded: ${photo.url}`);
        //? delete previous picture
        if (photo?.id) {
          await performDeleteRequest({
            url: API_ENDPOINTS.DELETE_MULTIPLE_PHOTOS(taskId),
            payload: {photo_ids: [photo.id]},
          });
          console.log(`Photo deleted: ${photo.id}`);
        }

        return true;
      } catch (error) {
        retries++;
        console.error(
          `Attempt ${retries} failed for photo ${photo.url}:`,
          error,
        );
        if (retries === PhotoUploadService.MAX_RETRIES) {
          console.error(`Max retries reached for photo ${photo.url}`);
          return false;
        }
        // Exponential backoff: wait 2^retries seconds before retrying
        await new Promise(resolve =>
          setTimeout(resolve, Math.pow(2, retries) * 1000),
        );
      }
    }
    return false;
  }

  private async processQueue(): Promise<void> {
    if (PhotoUploadService.isProcessing) {
      console.log('Queue processing skipped: already in progress');
      return;
    }

    PhotoUploadService.isProcessing = true;
    try {
      const queue = await PhotoQueueService.getQueue();
      if (queue.length === 0) {
        console.log('Queue is empty');
        return;
      }

      if (!(await this.isConnected())) {
        console.log('No network connection, skipping queue processing');
        return;
      }

      for (const task of queue) {
        for (const photo of task.photos) {
          const success = await this.uploadPhoto(task.taskId, photo);
          if (success) {
            await PhotoQueueService.clearQueueItem(task.taskId, photo.url);
            console.log(`Photo cleared from queue: ${photo.url}`);
          } else {
            console.log(`Photo upload failed, remains in queue: ${photo.url}`);
          }
        }
      }
    } catch (error) {
      console.error('Error processing queue:', error);
    } finally {
      PhotoUploadService.isProcessing = false;
    }
  }

  public start(): void {
    if (this.appState !== 'active' && this.appState !== 'background') {
      console.log('Service not started: app not in active or background state');
      return;
    }

    if (PhotoUploadService.intervalId) {
      console.log('Service already running');
      return;
    }

    console.log('Service started');
    PhotoUploadService.intervalId = setInterval(() => {
      console.log('Interval triggered');
      this.processQueue();
    }, PhotoUploadService.CHECK_INTERVAL);
    // Initial queue check after a short delay to avoid immediate processing
    setTimeout(() => this.processQueue(), 1000);
  }

  public stop(): void {
    if (PhotoUploadService.intervalId) {
      clearInterval(PhotoUploadService.intervalId);
      PhotoUploadService.intervalId = null;
      console.log('Service stopped');
    }
  }
}

export const initializePhotoUploadService = (): void => {
  const service = PhotoUploadService.getInstance();
  service.start();
};
