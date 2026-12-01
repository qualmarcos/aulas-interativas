import Foundation
import PDFKit
import Vision
import AppKit
let args = CommandLine.arguments
let url = URL(fileURLWithPath: args[1]); let outPath = args[2]
guard let doc = PDFDocument(url: url) else { print("erro"); exit(1) }
var out = ""
for i in 0..<doc.pageCount {
  autoreleasepool {
    guard let page = doc.page(at: i) else { return }
    let r = page.bounds(for: .mediaBox); let scale: CGFloat = 2.2
    let w = Int(r.width * scale), h = Int(r.height * scale)
    let cs = CGColorSpaceCreateDeviceRGB()
    guard let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue) else { return }
    ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1)); ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
    ctx.scaleBy(x: scale, y: scale); page.draw(with: .mediaBox, to: ctx)
    guard let img = ctx.makeImage() else { return }
    let req = VNRecognizeTextRequest(); req.recognitionLevel = .accurate; req.recognitionLanguages = ["pt-BR"]; req.usesLanguageCorrection = true
    try? VNImageRequestHandler(cgImage: img, options: [:]).perform([req])
    let obs = (req.results ?? []).sorted { a, b in
      let ya = a.boundingBox.midY, yb = b.boundingBox.midY
      if abs(ya - yb) > 0.012 { return ya > yb }; return a.boundingBox.minX < b.boundingBox.minX }
    let lines = obs.compactMap { $0.topCandidates(1).first?.string }
    out += "\n\n=== PÁGINA \(i + 1) ===\n" + lines.joined(separator: "\n")
    if (i + 1) % 20 == 0 { FileHandle.standardError.write("\(i + 1)/\(doc.pageCount)\n".data(using: .utf8)!) }
  }
}
try! out.write(toFile: outPath, atomically: true, encoding: .utf8)
print("ok", doc.pageCount)
