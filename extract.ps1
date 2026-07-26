$gLines = Get-Content 'C:\Users\wow10\.gemini\antigravity-ide\brain\fc046f89-013b-4c80-829d-9f1f45c0ef2a\.system_generated\steps\60\content.md'
$gStart = $false
$gOutput = @()
foreach ($l in $gLines) {
    if ($l -match '<svg') { $gStart = $true }
    if ($gStart) { $gOutput += $l }
    if ($gStart -and $l -match '</svg>') { break }
}
$gOutput | Set-Content 'c:\Users\wow10\Documents\penelitian\DII\garuda-pancasila.svg'

$mLines = Get-Content 'C:\Users\wow10\.gemini\antigravity-ide\brain\fc046f89-013b-4c80-829d-9f1f45c0ef2a\.system_generated\steps\111\content.md'
$mStart = $false
$mOutput = @()
foreach ($l in $mLines) {
    if ($l -match '<svg') { $mStart = $true }
    if ($mStart) { $mOutput += $l }
    if ($mStart -and $l -match '</svg>') { break }
}
$mOutput | Set-Content 'c:\Users\wow10\Documents\penelitian\DII\indonesia-map.svg'

Write-Host "Extracted SVGs successfully!"
