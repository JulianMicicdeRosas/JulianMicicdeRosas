@echo off
REM -------------------------------------------------------------
REM  Mirador - cerrar todo, chequear, abrir todo y chequear de nuevo.
REM  Cierra Mirador, OBS y Resolume, revisa la PC, los vuelve a abrir en
REM  lo de Mirador y prueba con la camara que la imagen llegue a las paredes.
REM  OJO: corta la proyeccion mientras reinicia (cerca de un minuto y medio).
REM
REM  Opciones (agregarlas al final de la linea de powershell):
REM    -SoloChequear   no cierra ni abre nada, solo revisa
REM    -SinPrueba      no proyecta el patron de prueba
REM    -Apps Mirador   reinicia solo Mirador (o OBS, o Resolume)
REM -------------------------------------------------------------
title Mirador - reiniciar y chequear
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0herramientas\reiniciar_sala.ps1" %*
