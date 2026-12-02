実写の奥行きを当てる AI のモデル（写真はスマホの外に送らない。ブラウザの中だけで動かす）

model_fp16.onnx / model_quantized.onnx
  Depth Anything V2 Small（Apache License 2.0）
  もと：https://huggingface.co/depth-anything/Depth-Anything-V2-Small
  ONNX にした物の出どころ：https://huggingface.co/onnx-community/depth-anything-v2-small （onnx/model_fp16.onnx・onnx/model_quantized.onnx）
  model_fp16.onnx＝GPU（WebGPU）用、model_quantized.onnx＝CPU（WASM）用

selfie_seg.onnx
  MediaPipe Selfie Segmentation（Apache License 2.0）
  ONNX にした物の出どころ：https://huggingface.co/onnx-community/mediapipe_selfie_segmentation （onnx/model.onnx）
  「人が大きく写っているか」を見て、合わせ方（肩ごし）をえらぶのに使う

Apache License 2.0 の全文：https://www.apache.org/licenses/LICENSE-2.0
使う所：js/depth.js。使うときだけ読みこむ。sw.js の CORE には入れない。
