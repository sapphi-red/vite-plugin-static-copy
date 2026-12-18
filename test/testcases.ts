type Testcase = {
  name: string
  src: string | null
  dest: string
  transformedContent?: string
  encoding?: BufferEncoding | 'buffer'
  contentType?: string
}

export const testcases: Record<string, Testcase[]> = {
  'vite.config.ts': [
    {
      name: 'empty dest',
      src: './foo.js',
      dest: '/foo.js',
    },
    {
      name: 'dot dest',
      src: './noext',
      dest: '/noext',
    },
    {
      name: 'dir to empty dest',
      src: './dir/bar.txt',
      dest: '/dir/bar.txt',
    },

    {
      name: 'file copy',
      src: './foo.txt',
      dest: '/fixture1/foo.txt',
    },
    {
      name: 'noext file copy',
      src: './noext',
      dest: '/fixture1/noext',
    },

    {
      name: 'dir copy (1)',
      src: './dir/bar.txt',
      dest: '/fixture3/dir/bar.txt',
    },
    {
      name: 'dir copy (2)',
      src: './dir/deep/bar.txt',
      dest: '/fixture3/dir/deep/bar.txt',
    },

    {
      name: 'glob copy (1)',
      src: './foo.txt',
      dest: '/fixture2/foo.txt',
    },
    {
      name: 'glob copy (2)',
      src: './foo.js',
      dest: '/fixture2/foo.js',
    },

    {
      name: 'transform file',
      src: './foo.txt',
      dest: '/fixture4/foo.txt',
      transformedContent: 'foo\ntransform file',
    },
    {
      name: 'async transform file',
      src: './foo.txt',
      dest: '/fixture4/foo.js',
      transformedContent: "console.log('foo')\ntransform file",
    },
    {
      name: 'transform glob.*',
      src: './foo.js',
      dest: '/fixture5/foo.js',
      transformedContent: "console.log('foo')\ntransform glob",
    },
    {
      name: 'override with later entry',
      src: './dir/deep/bar.txt',
      dest: '/fixture6/bar.txt',
    },
    {
      name: 'merge with later entry (1)',
      src: './dir/bar.txt',
      dest: '/fixture7/dir/bar.txt',
    },
    {
      name: 'merge with later entry (2)',
      src: './dir2/dir/foo.txt',
      dest: '/fixture7/dir/foo.txt',
    },
    {
      name: 'drop file',
      src: null,
      dest: '/fixture8/foo.txt',
    },
    {
      name: 'binary file read as buffer',
      src: './global.wasm',
      dest: '/fixture9/global.wasm',
      encoding: 'buffer',
    },

    {
      name: 'rename string',
      src: './foo.txt',
      dest: '/fixture10/foo2.txt',
    },
    {
      name: 'rename function',
      src: './foo.txt',
      dest: '/fixture10/v1/foo.txt',
    },
    {
      name: 'async rename function',
      src: './foo.txt',
      dest: '/fixture10/v2/foo.txt',
    },
    {
      name: 'overwrite=true',
      src: './foo.txt',
      dest: '/fixture11/overwriteDir/foo.txt',
    },
    {
      name: 'overwrite=false',
      src: './public/fixture11/notOverwriteDir/foo.txt',
      dest: '/fixture11/notOverwriteDir/foo.txt',
    },
    {
      name: 'overwrite=false with transform',
      src: './public/fixture11/notOverwriteDir/bar.txt',
      dest: '/fixture11/notOverwriteDir/bar.txt',
    },
    {
      name: 'modified extension, known content-type',
      src: 'foo.js',
      dest: '/fixture12/foo.txt',
      contentType: 'text/plain',
    },
    {
      name: 'modified extension, transformed, known content-type',
      src: null,
      dest: '/fixture12/foo.json',
      transformedContent: '{"value":"foo"}',
      contentType: 'application/json',
    },
    {
      name: 'modified extension, unknown content-type',
      src: 'foo.txt',
      dest: '/fixture12/foo.foo',
      contentType: '',
    },
    {
      name: 'absolute path dest',
      src: './foo.txt',
      dest: '/fixture13/foo.txt',
    },
    {
      name: 'absolute path dest with structured dir',
      src: './dir/bar.txt',
      dest: '/fixture13-structured/dir/bar.txt',
    },
    {
      name: 'absolute src and absolute dest',
      src: './dir/bar.txt',
      dest: '/fixture13-absolute-src/dir/bar.txt',
    },
    {
      name: 'rename with ../ (non-structured)',
      src: './foo.txt',
      dest: '/fixture14/renamed.txt',
    },
    {
      name: 'parent dir glob',
      src: '../fixtures2/baz.txt',
      dest: '/fixture15/fixtures2/baz.txt',
    },
    {
      name: 'rename ../ strips structured dir',
      src: './dir/bar.txt',
      dest: '/fixture16/bar.txt',
    },
    {
      name: 'rename ../ on deeper nesting',
      src: './dir/deep/bar.txt',
      dest: '/fixture16/dir/bar2.txt',
    },
    {
      name: 'stripBase single dir',
      src: './dir/bar.txt',
      dest: '/fixture17/bar.txt',
    },
    {
      name: 'stripBase deeper nesting',
      src: './dir/deep/bar.txt',
      dest: '/fixture17/deep/bar.txt',
    },
    {
      name: 'absolute path',
      src: './dir/bar.txt',
      dest: '/fixture18/dir/bar.txt',
    },
    {
      name: 'rename function can be equivalent to flat copy (1)',
      src: './to-flat/a.txt',
      dest: '/fixture19/a.txt',
    },
    {
      name: 'rename function can be equivalent to flat copy (2)',
      src: './to-flat/deep/b.txt',
      dest: '/fixture19/b.txt',
    },
    {
      name: 'stripBase true is equivalent to flat copy (1)',
      src: './to-flat/a.txt',
      dest: '/fixture20/a.txt',
    },
    {
      name: 'stripBase true is equivalent to flat copy (2)',
      src: './to-flat/deep/b.txt',
      dest: '/fixture20/b.txt',
    },
    {
      name: 'parent dir stripBase true flattens (1)',
      src: '../fixtures2/baz.txt',
      dest: '/fixture21/baz.txt',
    },
    {
      name: 'parent dir stripBase true flattens (2)',
      src: '../fixtures2/nested/qux.txt',
      dest: '/fixture21/qux.txt',
    },
    {
      name: 'parent dir stripBase 1 (1)',
      src: '../fixtures2/baz.txt',
      dest: '/fixture22/baz.txt',
    },
    {
      name: 'parent dir stripBase 1 (2)',
      src: '../fixtures2/nested/qux.txt',
      dest: '/fixture22/nested/qux.txt',
    },
    {
      name: 'stripBase true with multi-segment base',
      src: './dir/deep/bar.txt',
      dest: '/fixture23/bar.txt',
    },
    {
      name: 'rename object with name only',
      src: './foo.txt',
      dest: '/fixture24/newname.txt',
    },
    {
      name: 'rename object with stripBase and name',
      src: './dir/bar.txt',
      dest: '/fixture24/newname2.txt',
    },
    {
      name: 'rename function returning object with name',
      src: './foo.txt',
      dest: '/fixture24/fn-renamed.txt',
    },
    {
      name: 'rename function returning object with stripBase',
      src: './dir/bar.txt',
      dest: '/fixture24/bar.txt',
    },
    {
      name: 'parallel copy to same dir (1)',
      src: './eexist/a/1.txt',
      dest: '/eexist/a/1.txt',
    },
    {
      name: 'parallel copy to same dir (2)',
      src: './eexist/b/1.txt',
      dest: '/eexist/b/1.txt',
    },
    {
      name: 'multiple plugin instance',
      src: './foo.txt',
      dest: '/fixture1-1/foo.txt',
    },
  ],
  'vite.absolute.config.ts': [
    {
      name: 'copy',
      src: './foo.txt',
      dest: '/fixture1/foo.txt',
    },
  ],
  'vite.base.config.ts': [
    {
      name: 'copy',
      src: './foo.txt',
      dest: '/base/fixture1/foo.txt',
    },
  ],
  'vite.envs.config.ts': [
    {
      name: 'multi-environment build copy',
      src: './foo.txt',
      dest: '/fixture/foo.txt',
    },
  ],
  'vite.no-error-on-missing.config.ts': [
    {
      name: 'copy next to a target that matches no file',
      src: './foo.txt',
      dest: '/fixture1/foo.txt',
    },
    {
      name: 'nothing for a target that matches no file',
      src: null,
      dest: '/missing/does-not-exist.txt',
    },
  ],
}
