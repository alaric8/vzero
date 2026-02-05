import {defineConfig} from "tsdown"
export default defineConfig({
      entry:{
          "index":   "src/index.ts",
          "bin/cli":  "bin/cli.ts"
      },
      platform:"node",
      dts:true,
      copy:[
            "index.html"
      ]
      
      // dts:{
      //       tsgo:true
      // },
      // exports:true
})
