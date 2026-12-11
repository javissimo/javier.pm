// Writes a greyscale mask of the photo's subject (white) against its background (black),
// using the Vision framework's subject detection. Usage: swift mask.swift source.jpg mask.png
import AppKit
import CoreImage
import Vision

let arguments = CommandLine.arguments
let source = URL(fileURLWithPath: arguments[1])
let output = URL(fileURLWithPath: arguments[2])

let handler = VNImageRequestHandler(url: source, options: [:])
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let result = request.results?.first else {
    FileHandle.standardError.write("No subject found\n".data(using: .utf8)!)
    exit(1)
}
let buffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
let image = CIImage(cvPixelBuffer: buffer)
try CIContext().writePNGRepresentation(
    of: image, to: output, format: .L8, colorSpace: CGColorSpace(name: CGColorSpace.linearGray)!)
print("mask \(Int(image.extent.width))x\(Int(image.extent.height))")
