import AsyncStorage from '@react-native-async-storage/async-storage';
import {generateUniqueId} from '@utils';
import RNFS from 'react-native-fs';

const QUEUE_KEY = '@uploadQueue';

type Photo = {
  id?: number;
  url: string;
  label?: string;
};

type Exterior = {
  [key: string]: Photo | null;
};

type PhotosData = {
  exterior?: Exterior;
  interior?: Photo[];
  damaged?: Photo[];
};

type QueueItem = {
  taskId: string | number;
  photos: PhotosData;
};

export class PhotoQueueService {
  public static async savePhotosToUploadQueue(
    taskId: string | number,
    photos: PhotosData,
  ): Promise<void> {
    const processedPhotos = await this.processPhotosData(photos);

    const processPhotosString = JSON.stringify(processedPhotos);
    const photosString = JSON.stringify(photos);

    //* only add items in queue if we save some photos in library
    if (processPhotosString === photosString) {
      return;
    }

    await this.updatePhotoQueue(taskId, processedPhotos);
  }

  public static async getQueue(): Promise<QueueItem[]> {
    const currentQueue: QueueItem[] = JSON.parse(
      (await AsyncStorage.getItem(QUEUE_KEY)) || '[]',
    );
    return currentQueue;
  }

  public static async clearQueueItem(taskId: string | number): Promise<void> {
    const currentQueue = await this.getQueue();
    const updatedQueue = currentQueue.filter(queue => queue.taskId !== taskId);

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(updatedQueue));
  }

  //* save image permanently in library and gets its data
  private static async generatePermanentPhotoUri(
    imageUri: string,
  ): Promise<string> {
    const fileName = `photo_${generateUniqueId()}.jpg`;
    const destinationPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;
    await RNFS.copyFile(imageUri, destinationPath);
    return `file://${destinationPath}`;
  }

  //TODO: create method to check status (taskId) => status -{(whether its photos are saved in storage or not)}-

  private static async processPhotoArray(photos: Photo[]): Promise<Photo[]> {
    return Promise.all(
      photos.map(async photo => {
        if (!photo.id && photo.url) {
          return {
            ...photo,
            url: await this.generatePermanentPhotoUri(photo.url),
          };
        }
        return photo;
      }),
    );
  }

  private static async processPhotosData(
    data: PhotosData,
  ): Promise<PhotosData> {
    const processedData: PhotosData = JSON.parse(JSON.stringify(data));

    //? Exterior
    if (processedData.exterior) {
      for (const key in processedData.exterior) {
        const photo = processedData.exterior[key];
        if (photo && !photo.id && photo.url) {
          photo.url = await this.generatePermanentPhotoUri(photo.url);
        }
      }
    }

    //? interior
    if (processedData.interior) {
      processedData.interior = await this.processPhotoArray(
        processedData.interior,
      );
    }

    //? damaged
    if (processedData.damaged) {
      processedData.damaged = await this.processPhotoArray(
        processedData.damaged,
      );
    }

    return processedData;
  }

  //* store meta data in asyncStorage about photos as a queue
  private static async updatePhotoQueue(
    taskId: string | number,
    photos: PhotosData,
  ): Promise<void> {
    const currentQueue = await this.getQueue();
    const queueItem: QueueItem = {taskId, photos};
    const existingIndex = currentQueue.findIndex(
      item => item.taskId === taskId,
    );

    if (existingIndex !== -1) {
      currentQueue[existingIndex] = queueItem;
    } else {
      currentQueue.push(queueItem);
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(currentQueue));
  }
}
