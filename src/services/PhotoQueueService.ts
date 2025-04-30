import AsyncStorage from '@react-native-async-storage/async-storage';
import {generateUniqueId} from '@utils';
import RNFS from 'react-native-fs';

const QUEUE_KEY = '@uploadQueue';

export type Photo = {
  id?: number;
  url: string;
  label?: string;
  category?: string;
};

export type QueueItem = {
  taskId: string;
  photos: Photo[];
};

export class PhotoQueueService {
  public static async savePhotoToUploadQueue(
    taskId: string,
    photo: Photo,
  ): Promise<void> {
    if (!taskId || !photo?.url) {
      throw new Error('Invalid taskId or photo URL');
    }
    const taskIdString = String(taskId);
    const permanentUrl = await this.generatePermanentPhotoUri(photo);
    const updatedPhoto: Photo = {...photo, url: permanentUrl};

    await this.updatePhotoQueue(taskIdString, updatedPhoto);
  }

  public static async getQueue(): Promise<QueueItem[]> {
    const currentQueue: QueueItem[] = JSON.parse(
      (await AsyncStorage.getItem(QUEUE_KEY)) || '[]',
    );
    return currentQueue;
  }

  public static async clearQueueItem(
    taskId: string,
    url: string,
  ): Promise<void> {
    const currentQueue = await this.getQueue();
    const taskIndex = currentQueue.findIndex(
      item => item.taskId === String(taskId),
    );

    if (taskIndex === -1) {
      return;
    }

    const taskQueue = currentQueue[taskIndex].photos;
    const photoIndex = taskQueue.findIndex(photo => photo.url === url);

    if (photoIndex === -1) {
      return;
    }

    taskQueue.splice(photoIndex, 1);

    if (taskQueue.length === 0) {
      currentQueue.splice(taskIndex, 1);
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(currentQueue));
  }

  public static async hasPhotosInQueue(taskId: string): Promise<boolean> {
    const currentQueue = await this.getQueue();
    const task = currentQueue.find(item => item.taskId === String(taskId));
    return task ? task.photos?.length > 0 : false;
  }

  public static async getPhotosByLabelCategory(
    taskId: string,
    category: string,
    label: string,
  ): Promise<Photo[]> {
    const currentQueue = await this.getQueue();
    const task = currentQueue.find(item => item.taskId === String(taskId));
    if (!task) {
      return [];
    }
    return task.photos.filter(
      photo => photo.category === category && photo.label === label,
    );
  }

  public static async deleteByLabelCategory(
    taskId: string,
    category: string,
    label: string,
  ): Promise<void> {
    const currentQueue = await this.getQueue();
    const taskIndex = currentQueue.findIndex(
      item => item.taskId === String(taskId),
    );
    if (taskIndex === -1) {
      return;
    }

    currentQueue[taskIndex].photos = currentQueue[taskIndex].photos.filter(
      photo => !(photo.category === category && photo.label === label),
    );

    if (currentQueue[taskIndex].photos.length === 0) {
      currentQueue.splice(taskIndex, 1);
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(currentQueue));
  }

  public static async getPhotosByCategory(
    taskId: string,
    category: string,
  ): Promise<Photo[]> {
    const currentQueue = await this.getQueue();
    const task = currentQueue.find(item => item.taskId === String(taskId));
    if (!task) {
      return [];
    }
    return task.photos.filter(photo => photo.category === category);
  }

  //* save image permanently in library and gets its data
  private static async generatePermanentPhotoUri(
    photo: Photo,
  ): Promise<string> {
    const {category, url, id, label} = photo;
    const baseName = [id, category, label]
      .filter(v => v !== undefined)
      .join('');

    const isExterior = category === 'exterior';
    const fileName = isExterior
      ? `photo_${baseName}.jpg`
      : `photo_${baseName}_${generateUniqueId()}.jpg`;

    const destinationPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

    if (isExterior && (await RNFS.exists(destinationPath))) {
      await RNFS.unlink(destinationPath);
    }

    await RNFS.copyFile(url, destinationPath);
    return `file://${destinationPath}`;
  }

  //* store meta data in asyncStorage about photos as a queue
  private static async updatePhotoQueue(
    taskId: string,
    photo: Photo,
  ): Promise<void> {
    const currentQueue = await this.getQueue();
    const task = currentQueue.find(item => item.taskId === String(taskId));

    if (!task) {
      currentQueue.push({taskId, photos: [photo]});
    } else {
      const duplicateIndex = task.photos.findIndex(p => p.url === photo.url);
      duplicateIndex !== -1
        ? (task.photos[duplicateIndex] = photo)
        : task.photos.push(photo);
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(currentQueue));
  }

  public static async deleteAll() {
    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify([]));
  }

  public static async deleteByCategory(
    taskId: string,
    category: string,
  ): Promise<void> {
    const currentQueue = await this.getQueue();
    const taskIndex = currentQueue.findIndex(
      item => item.taskId === String(taskId),
    );

    if (taskIndex === -1) {
      return;
    }

    currentQueue[taskIndex].photos = currentQueue[taskIndex].photos.filter(
      photo => photo.category !== category,
    );

    if (currentQueue[taskIndex].photos.length === 0) {
      currentQueue.splice(taskIndex, 1);
    }

    await AsyncStorage.setItem(QUEUE_KEY, JSON.stringify(currentQueue));
  }
}
