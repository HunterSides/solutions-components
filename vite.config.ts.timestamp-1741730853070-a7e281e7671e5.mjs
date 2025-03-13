// vite.config.ts
import { defineConfig } from "file:///C:/Users/john4818/Documents/GitHub/solutions-components/node_modules/vite/dist/node/index.js";
import { useLumina } from "file:///C:/Users/john4818/Documents/GitHub/solutions-components/node_modules/@arcgis/lumina-compiler/dist/index.js";
var vite_config_default = defineConfig({
  plugins: [
    useLumina({
      build: {
        // If you require React 18 wrappers, they can be enabled by
        // following the wrappers documentation:
        // https://qawebgis.esri.com/components/lumina/build#buildwrappers
        /* wrappers: [
          {
            type: "react18",
            proxiesFile: "../lumina-components-react/src/components.ts",
          },
        ], */
      }
      // [acme] TODO: Update the URLs to public documentation and demos for your components. For internal packages, can link to internal Storybook or Devtopia source code
      /*documentation: {
        getComponentDocsUrl: (tag) =>
          `https://developers.arcgis.com/javascript/latest/components/storybook/?path=/docs/map-components_component-${tag}--docs`,
        getComponentDemoUrl: (tag) =>
          `https://developers.arcgis.com/javascript/latest/components/storybook/?path=/story/map-components_component-reference-${tag}--${tag}`,
      },*/
    })
  ]
  /*
   * While useLumina() pre-configures everything for you, you can still
   * provide any Vite, Vitest, ESBuild or Rollup configuration option. See:
   * - https://vitejs.dev/config/
   * - https://vitest.dev/config/
   */
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxqb2huNDgxOFxcXFxEb2N1bWVudHNcXFxcR2l0SHViXFxcXHNvbHV0aW9ucy1jb21wb25lbnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxqb2huNDgxOFxcXFxEb2N1bWVudHNcXFxcR2l0SHViXFxcXHNvbHV0aW9ucy1jb21wb25lbnRzXFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy9qb2huNDgxOC9Eb2N1bWVudHMvR2l0SHViL3NvbHV0aW9ucy1jb21wb25lbnRzL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSBcInZpdGVcIjtcclxuaW1wb3J0IHsgdXNlTHVtaW5hIH0gZnJvbSBcIkBhcmNnaXMvbHVtaW5hLWNvbXBpbGVyXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHBsdWdpbnM6IFtcclxuICAgIHVzZUx1bWluYSh7XHJcbiAgICAgIGJ1aWxkOiB7XHJcbiAgICAgICAgLy8gSWYgeW91IHJlcXVpcmUgUmVhY3QgMTggd3JhcHBlcnMsIHRoZXkgY2FuIGJlIGVuYWJsZWQgYnlcclxuICAgICAgICAvLyBmb2xsb3dpbmcgdGhlIHdyYXBwZXJzIGRvY3VtZW50YXRpb246XHJcbiAgICAgICAgLy8gaHR0cHM6Ly9xYXdlYmdpcy5lc3JpLmNvbS9jb21wb25lbnRzL2x1bWluYS9idWlsZCNidWlsZHdyYXBwZXJzXHJcbiAgICAgICAgLyogd3JhcHBlcnM6IFtcclxuICAgICAgICAgIHtcclxuICAgICAgICAgICAgdHlwZTogXCJyZWFjdDE4XCIsXHJcbiAgICAgICAgICAgIHByb3hpZXNGaWxlOiBcIi4uL2x1bWluYS1jb21wb25lbnRzLXJlYWN0L3NyYy9jb21wb25lbnRzLnRzXCIsXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIF0sICovXHJcbiAgICAgIH0sXHJcbiAgICAgIC8vIFthY21lXSBUT0RPOiBVcGRhdGUgdGhlIFVSTHMgdG8gcHVibGljIGRvY3VtZW50YXRpb24gYW5kIGRlbW9zIGZvciB5b3VyIGNvbXBvbmVudHMuIEZvciBpbnRlcm5hbCBwYWNrYWdlcywgY2FuIGxpbmsgdG8gaW50ZXJuYWwgU3Rvcnlib29rIG9yIERldnRvcGlhIHNvdXJjZSBjb2RlXHJcbiAgICAgIC8qZG9jdW1lbnRhdGlvbjoge1xyXG4gICAgICAgIGdldENvbXBvbmVudERvY3NVcmw6ICh0YWcpID0+XHJcbiAgICAgICAgICBgaHR0cHM6Ly9kZXZlbG9wZXJzLmFyY2dpcy5jb20vamF2YXNjcmlwdC9sYXRlc3QvY29tcG9uZW50cy9zdG9yeWJvb2svP3BhdGg9L2RvY3MvbWFwLWNvbXBvbmVudHNfY29tcG9uZW50LSR7dGFnfS0tZG9jc2AsXHJcbiAgICAgICAgZ2V0Q29tcG9uZW50RGVtb1VybDogKHRhZykgPT5cclxuICAgICAgICAgIGBodHRwczovL2RldmVsb3BlcnMuYXJjZ2lzLmNvbS9qYXZhc2NyaXB0L2xhdGVzdC9jb21wb25lbnRzL3N0b3J5Ym9vay8/cGF0aD0vc3RvcnkvbWFwLWNvbXBvbmVudHNfY29tcG9uZW50LXJlZmVyZW5jZS0ke3RhZ30tLSR7dGFnfWAsXHJcbiAgICAgIH0sKi9cclxuICAgIH0pLFxyXG4gIF0sXHJcbiAgLypcclxuICAgKiBXaGlsZSB1c2VMdW1pbmEoKSBwcmUtY29uZmlndXJlcyBldmVyeXRoaW5nIGZvciB5b3UsIHlvdSBjYW4gc3RpbGxcclxuICAgKiBwcm92aWRlIGFueSBWaXRlLCBWaXRlc3QsIEVTQnVpbGQgb3IgUm9sbHVwIGNvbmZpZ3VyYXRpb24gb3B0aW9uLiBTZWU6XHJcbiAgICogLSBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xyXG4gICAqIC0gaHR0cHM6Ly92aXRlc3QuZGV2L2NvbmZpZy9cclxuICAgKi9cclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBbVcsU0FBUyxvQkFBb0I7QUFDaFksU0FBUyxpQkFBaUI7QUFFMUIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUztBQUFBLElBQ1AsVUFBVTtBQUFBLE1BQ1IsT0FBTztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BVVA7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBUUYsQ0FBQztBQUFBLEVBQ0g7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFPRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
