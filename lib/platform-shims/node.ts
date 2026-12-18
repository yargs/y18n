import {readFileSync, statSync, writeFile} from 'node:fs';
import {format} from 'node:util';
import {resolve} from 'node:path';

export default {
  fs: {
    readFileSync,
    writeFile,
  },
  format,
  resolve,
  exists: (file: string) => {
    try {
      return statSync(file).isFile();
    } catch (err) {
      return false;
    }
  },
};
