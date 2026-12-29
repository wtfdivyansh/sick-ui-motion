// Opens a page in WebKit, the engine of Safari, runs a script in it and saves a picture. Used by scripts/icons.mts --safari.
// swift scripts/icons-safari.swift page.html script.js out.png width height
import AppKit
import WebKit

let given = CommandLine.arguments
final class Page: NSObject, WKNavigationDelegate {
  func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
    let script = (try? String(contentsOfFile: given[2], encoding: .utf8)) ?? ""
    view.callAsyncJavaScript(script, arguments: [:], in: nil, in: .page) { result in
      switch result {
      case .success(let value): print(value ?? "")
      case .failure(let error): print("Failed:", error)
      }
      let picture = WKSnapshotConfiguration()
      picture.afterScreenUpdates = true
      picture.snapshotWidth = NSNumber(value: Double(given[4])! / Double(NSScreen.main?.backingScaleFactor ?? 1))
      view.takeSnapshot(with: picture) { image, _ in
        if let tiff = image?.tiffRepresentation, let png = NSBitmapImageRep(data: tiff)?.representation(using: .png, properties: [:]) {
          try? png.write(to: URL(fileURLWithPath: given[3]))
        }
        exit(0)
      }
    }
  }
}

let app = NSApplication.shared
app.setActivationPolicy(.accessory)
let frame = NSRect(x: 0, y: 0, width: Double(given[4])!, height: Double(given[5])!)
let window = NSWindow(contentRect: frame, styleMask: [.borderless], backing: .buffered, defer: false)
let view = WKWebView(frame: frame), page = Page()
// a window nobody can see is told to stand still, and then nothing in it moves
let watch = NSSelectorFromString("_setWindowOcclusionDetectionEnabled:")
if view.responds(to: watch) {
  typealias Setter = @convention(c) (AnyObject, Selector, Bool) -> Void
  unsafeBitCast(view.method(for: watch), to: Setter.self)(view, watch, false)
}
view.navigationDelegate = page
window.contentView = view
window.level = NSWindow.Level(rawValue: -1000)
window.orderFrontRegardless()
let address = URL(fileURLWithPath: given[1])
view.loadFileURL(address, allowingReadAccessTo: address.deletingLastPathComponent())
app.run()
