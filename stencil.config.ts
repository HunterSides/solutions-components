import autoprefixer from 'autoprefixer';
import { Config } from '@stencil/core';
import { sass } from '@stencil/sass';
import { postcss } from '@stencil-community/postcss';
import tailwindcss from 'tailwindcss';
import tailwindConfig from './tailwind.config';
import { generatePreactTypes } from './support/preact';
import resolvePkg from 'resolve-pkg';
import { arcgisOutputTarget, makeArcgisExternal, makeCalciteExternal } from '@arcgis/components-plugins';

export const config: Config = {
  namespace: 'solutions-components',
  globalStyle: 'src/assets/styles/styles.scss',
  minifyJs: true,
  minifyCss: true,
  sourceMap: false,
  outputTargets: [
    arcgisOutputTarget(),
    {
      type: 'dist',
      copy: [
        { src: 'assets', dest: 'assets' },
        { src: 'demos',  dest: 'demos'  },
        { src: 'utils',  dest: 'utils'  },
        {
          src: resolvePkg('@esri/calcite-components/dist/calcite') ?? '',
          dest: 'vendor/calcite-components',
        },
        {
          src: resolvePkg('@arcgis/instant-apps-components/dist/instant-apps-components') ?? '',
          dest: 'vendor/instant-apps-components',
        },
        {
          src: resolvePkg('@arcgis/instant-apps-components/dist/assets') ?? '',
          dest: 'vendor/instant-apps-components/assets',
        },
      ],
    },
    {
      type: 'docs-readme'
    },
    {
       type: 'custom',
       name: 'preact',
       generator: generatePreactTypes
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements'
    },
  ],
  testing: {
    browserHeadless: 'new',
    testPathIgnorePatterns: [
      'dist/',
      'placeholder_tests'
    ],
    transform: {
      '^.+\\.[jt]sx?$': '<rootDir>/node_modules/@stencil/core/testing/jest-preprocessor.js'
    }
  },
  plugins: [
    sass({
      injectGlobalPaths: ['src/assets/styles/includes.scss']
    }),
    postcss({
      plugins: [
        tailwindcss(tailwindConfig),
        autoprefixer()
      ]
    })
  ],
  rollupPlugins: {
    before: [makeArcgisExternal(), makeCalciteExternal()],
    after: [],
  },
  preamble: 'Copyright 2022 Esri\nLicensed under the Apache License, Version 2.0\nhttp://www.apache.org/licenses/LICENSE-2.0'
};
