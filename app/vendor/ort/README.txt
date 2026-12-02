onnxruntime-web 1.31.1（Microsoft。MIT License）
出どころ：https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/
  ort.webgpu.min.mjs / ort-wasm-simd-threaded.asyncify.mjs / ort-wasm-simd-threaded.asyncify.wasm …… GPU（WebGPU）で動かす部品
  ort.wasm.min.mjs / ort-wasm-simd-threaded.mjs / ort-wasm-simd-threaded.wasm …… CPU（WASM）で動かす部品
使う所：js/depth.js（実写の奥行き）。使うときだけ読みこむ。sw.js の CORE には入れない。
ライセンスの全文：https://github.com/microsoft/onnxruntime/blob/main/LICENSE

MIT License
Copyright (c) Microsoft Corporation
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
