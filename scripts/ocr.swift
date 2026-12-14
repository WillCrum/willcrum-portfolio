// Prints the text macOS recognizes in each image, with positions, as JSON.
// Used by build-deck.mjs to repair text that a PDF export leaves unreadable.
import Foundation
import ImageIO
import Vision

var pages: [[[String: Any]]] = []
for path in CommandLine.arguments.dropFirst() {
  let source = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil)!
  let image = CGImageSourceCreateImageAtIndex(source, 0, nil)!
  let request = VNRecognizeTextRequest()
  request.recognitionLevel = .accurate
  try VNImageRequestHandler(cgImage: image).perform([request])
  pages.append((request.results ?? []).compactMap { observation in
    guard let best = observation.topCandidates(1).first else { return nil }
    let box = observation.boundingBox  // 0–1, origin bottom-left
    return [
      "text": best.string,
      "x": box.minX * 100,  // left edge
      "y": (1 - box.midY) * 100,
    ]
  })
}
FileHandle.standardOutput.write(try JSONSerialization.data(withJSONObject: pages))
