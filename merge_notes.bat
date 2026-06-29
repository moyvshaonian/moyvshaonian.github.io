@echo off
echo Merging analog_notes.pdf...
copy /b analog_notes.part1 + analog_notes.part2 analog_notes.pdf
echo Merging dsp_notes.pdf...
copy /b dsp_notes.part1 + dsp_notes.part2 dsp_notes.pdf
echo Done! Split files can be deleted.
pause
