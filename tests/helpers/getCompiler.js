import path from 'path';

import webpack from 'webpack';

const fixturesDir = path.resolve(import.meta.dirname, '..', 'fixtures');

const getCompiler = (outputOptions = {}) => {
  const compiler = webpack({
    context: fixturesDir,
    mode: 'production',
    entry: path.resolve(fixturesDir, 'dummy-entry'),
    output: {
      clean: true,
      path: path.resolve(fixturesDir, 'dist'),
      ...outputOptions,
    },
  });

  return compiler;
};

export default getCompiler;
