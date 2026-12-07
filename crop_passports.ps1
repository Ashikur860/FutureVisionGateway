Add-Type -AssemblyName System.Drawing

function Crop-ImageMargins {
    param(
        [string]$Path,
        [double]$CropPercent = 0.04
    )

    if (-not (Test-Path $Path)) {
        Write-Host "File not found: $Path"
        return
    }

    $sourceImage = [System.Drawing.Image]::FromFile($Path)
    $origWidth = $sourceImage.Width
    $origHeight = $sourceImage.Height

    # Crop off CropPercent (e.g. 4-6%) from left, right, top, bottom
    $cropX = [int]($origWidth * $CropPercent)
    $cropY = [int]($origHeight * $CropPercent)
    $newWidth = $origWidth - ($cropX * 2)
    $newHeight = $origHeight - ($cropY * 2)

    $rect = New-Object System.Drawing.Rectangle($cropX, $cropY, $newWidth, $newHeight)
    $bmp = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
    $graphics = [System.Drawing.Graphics]::FromImage($bmp)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality

    $destRect = New-Object System.Drawing.Rectangle(0, 0, $newWidth, $newHeight)
    $graphics.DrawImage($sourceImage, $destRect, $rect, [System.Drawing.GraphicsUnit]::Pixel)

    $graphics.Dispose()
    $sourceImage.Dispose()

    $tempPath = $Path + ".tmp"
    $ext = [System.IO.Path]::GetExtension($Path).ToLower()
    if ($ext -eq ".png") {
        $bmp.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Png)
    } else {
        $bmp.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    }
    $bmp.Dispose()

    Move-Item -Path $tempPath -Destination $Path -Force
    Write-Host "Cropped ${Path} (${origWidth}x${origHeight} -> ${newWidth}x${newHeight})"
}

Crop-ImageMargins -Path "C:\FutureVision Gateway\public\assets\passport-slovakia.jpg" -CropPercent 0.05
Crop-ImageMargins -Path "C:\FutureVision Gateway\public\assets\passport-czech.jpg" -CropPercent 0.05
Crop-ImageMargins -Path "C:\FutureVision Gateway\public\assets\passport-poland.jpg" -CropPercent 0.05
Crop-ImageMargins -Path "C:\FutureVision Gateway\public\assets\passport-malaysia.png" -CropPercent 0.04
