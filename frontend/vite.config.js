// // import { defineConfig } from 'vite'
// // import react from '@vitejs/plugin-react'

// // // https://vite.dev/config/
// // export default defineConfig({
// //   plugins: [react()],
// // })

// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';

// // export default defineConfig({
// //   plugins: [react()],
// // });



// // import { defineConfig } from 'vite'
// // import react from '@vitejs/plugin-react'

// // export default defineConfig({
// //   plugins: [react()],
// //   server: {
// //     proxy: {
// //       '/api': {
// //         target: 'http://localhost:5000',
// //         changeOrigin: true,
// //         secure: false,
// //       },
// //     },
// //   },
// // })



// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';
// // import path from 'path';

// // export default defineConfig({
// //   plugins: [react()],
// //   resolve: {
// //     alias: {
// //       '@': path.resolve(__dirname, './src'),
// //     },
// //   },
// //   server: {
// //     port: 5173,
// //     proxy: {
// //       '/api': {
// //         target: 'http://localhost:5000',
// //         changeOrigin: true,
// //         secure: false,
// //       },
// //     },
// //   },
// //   build: {
// //     outDir: 'dist',
// //     sourcemap: true,
// //   },
// // });

// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';
// // import path from 'path';

// // export default defineConfig({
// //   plugins: [
// //     react({
// //       // Explicitly include JSX files
// //       include: '**/*.jsx',
// //       // Add these options for better React Refresh support
// //       fastRefresh: true,
// //       // Enable Babel transformation
// //       jsxRuntime: 'automatic'
// //     })
// //   ],
// //   resolve: {
// //     alias: {
// //       '@': path.resolve(__dirname, './src'),
// //     },
// //   },
// //   server: {
// //     port: 5173,
// //     proxy: {
// //       '/api': {
// //         target: 'http://localhost:5000',
// //         changeOrigin: true,
// //         secure: false,
// //       },
// //     },
// //   },
// //   build: {
// //     outDir: 'dist',
// //     sourcemap: true,
// //   },
// // });



// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';

// // export default defineConfig({
// //   plugins: [
// //     react({
// //       fastRefresh: false
// //     })
// //   ]
// // });



// // vite.config.js
// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';

// // export default defineConfig({
// //   plugins: [
// //     react({
// //       // Explicit configuration
// //       include: '**/*.jsx',
// //       fastRefresh: true,
// //       jsxRuntime: 'automatic',
// //       // Disable Babel to avoid conflicts
// //       babel: {
// //         plugins: []
// //       },
// //       // Add this for better detection
// //       parser: {
// //         dynamicImport: false
// //       }
// //     })
// //   ],
// //   server: {
// //     port: 5173,
// //     proxy: {
// //       '/api': {
// //         target: 'http://localhost:5000',
// //         changeOrigin: true,
// //         secure: false,
// //       },
// //     },
// //   },
// // });
// // vite.config.js
// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';

// // export default defineConfig({
// //   plugins: [
// //     react({
// //       // Node.js 22 compatible settings
// //       include: '**/*.jsx',
// //       fastRefresh: true,
// //       jsxRuntime: 'automatic',
// //       // Add these for Node.js 22
// //       optimizeDeps: {
// //         include: ['react', 'react-dom', 'react-router-dom']
// //       },
// //       // Enable esbuild for better performance
// //       esbuild: {
// //         jsx: 'automatic'
// //       }
// //     })
// //   ],
// //   server: {
// //     port: 5173,
// //     proxy: {
// //       '/api': {
// //         target: 'http://localhost:5000',
// //         changeOrigin: true,
// //         secure: false,
// //       },
// //     },
// //   },
// //   build: {
// //     // Node.js 22 build optimizations
// //     target: 'esnext',
// //     minify: 'terser',
// //     sourcemap: true,
// //   },
// // });



// // import { defineConfig } from 'vite';
// // import react from '@vitejs/plugin-react';

// // export default defineConfig({
// //   plugins: [
// //     react({
// //       jsxRuntime: 'automatic',
// //       jsxImportSource: 'react',
// //       babel: {
// //         plugins: [
// //           ['babel-plugin-react-compiler', {}] // React 19 Compiler کے لیے
// //         ]
// //       }
// //     })
// //   ],
// //   server: {
// //     port: 5173,
// //     strictPort: true, // پورٹ کو lock کرتا ہے
// //     proxy: {
// //       '/api': {
// //         target: 'http://localhost:5000',
// //         changeOrigin: true,
// //         rewrite: (path) => path.replace(/^\/api/, '') // API routes کو clean کرتا ہے
// //       }
// //     },
// //     open: true // ایپ لانچ ہوتے ہی براؤزر کھولتا ہے
// //   },
// //   optimizeDeps: {
// //     include: [
// //       'react',
// //       'react-dom',
// //       'react-dom/client', // React 19 کے لیے ضروری
// //       'react-router-dom'
// //     ],
// //     exclude: ['js-big-decimal'] // اگر کسی بڑی لائبریری سے مسائل ہوں
// //   },
// //   build: {
// //     target: 'es2022', // Node.js 22 کے لیے بہتر
// //     minify: 'terser',
// //     sourcemap: true,
// //     chunkSizeWarningLimit: 1600, // بڑے فائیلز کے لیے وارننگ limit
// //     rollupOptions: {
// //       output: {
// //         manualChunks: {
// //           react: ['react', 'react-dom'],
// //           router: ['react-router-dom']
// //         }
// //       }
// //     }
// //   },
// //   preview: {
// //     port: 5173 // Preview موڈ کے لیے پورٹ
// //   }
// // });





// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'automatic',
      jsxImportSource: 'react',
      babel: {
        plugins: [
          ['babel-plugin-react-compiler', {}] // React 19 Compiler
        ]
      }
    })
  ],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        // Removed rewrite rule to preserve /api prefix
      }
    },
    open: true
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-dom/client', // React 19 requirement
      'react-router-dom'
    ],
    exclude: ['js-big-decimal'] // Exclude problematic dependencies
  },
  build: {
    target: 'es2022', // Modern JavaScript target
    minify: 'terser',
    sourcemap: true,
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          router: ['react-router-dom']
        }
      }
    }
  },
  preview: {
    port: 5173 // Same port as dev server for consistency
  }
});




// // vite.config.js
// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     port: 5173,
//     proxy: {
//       '/api': {
//         target: 'http://localhost:5000',
//         changeOrigin: true,
//         secure: false,
//         rewrite: (path) => path.replace(/^\/api/, '/api'),
//         configure: (proxy, _options) => {
//           proxy.on('proxyReq', (proxyReq, req, res) => {
//             console.log('Proxying request:', req.url);
//           });
//           proxy.on('error', (err, req, res) => {
//             console.error('Proxy error:', err);
//           });
//         }
//       }
//     }
//   }
// });