@echo off
setlocal

set "JAVA_EXE=C:\Program Files\Java\jdk-24\bin\java.exe"
if not exist "%JAVA_EXE%" set "JAVA_EXE=java"

set "WRAPPER_JAR=%~dp0.mvn\wrapper\maven-wrapper.jar"

"%JAVA_EXE%" --enable-native-access=ALL-UNNAMED "-Dmaven.multiModuleProjectDirectory=%~dp0." -cp "%WRAPPER_JAR%" org.apache.maven.wrapper.MavenWrapperMain %*
