import { FileNode } from '../types/file';
import { loadTree, saveTree } from './persistence';

const sleep = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

function maybeFail() {
  if (Math.random() < 0.03) {
    throw new Error('Mock API request failed');
  }
}

export const fileApi = {
  async getTree(): Promise<FileNode[]> {
    await sleep();
    maybeFail();
    return loadTree();
  },

  async putTree(tree: FileNode[]): Promise<FileNode[]> {
    await sleep();
    maybeFail();
    saveTree(tree);
    return tree;
  },

  async postTree(tree: FileNode[]): Promise<FileNode[]> {
    await sleep();
    maybeFail();
    saveTree(tree);
    return tree;
  },

  async deleteTree(tree: FileNode[]): Promise<FileNode[]> {
    await sleep();
    maybeFail();
    saveTree(tree);
    return tree;
  }
};
