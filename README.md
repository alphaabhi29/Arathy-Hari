# Wedding Invitation — Spring Boot Sample

A mobile-first wedding invitation website served by Spring Boot. The supplied wedding video is stored under Spring Boot's static resources and remains fixed behind the scrolling sections.

## Requirements
- Java 21 (JDK)
- Apache Maven 3.6.3 or newer
- Internet connection on the first build so Maven can download dependencies

## Run in Windows PowerShell
Open PowerShell in this project folder and run:

```powershell
mvn spring-boot:run
```

Then open: http://localhost:8080

To stop the server, press `Ctrl + C`.

## Build an executable JAR

```powershell
mvn clean package
java -jar target/wedding-invitation-1.0.0.jar
```

Then open: http://localhost:8080

## Project structure

```text
wedding-invitation/
├── pom.xml
└── src/
    └── main/
        ├── java/com/abhiram/weddinginvitation/
        │   └── WeddingInvitationApplication.java
        └── resources/
            ├── application.properties
            └── static/
                ├── index.html
                ├── styles.css
                ├── script.js
                └── assets/wedding-background.mp4
```

## Customize later
Edit `src/main/resources/static/index.html` to replace the sample names, date, story, programme timings and venue. Replace `assets/wedding-background.mp4` to use another video. The background video is muted by default because browsers generally block autoplay with sound; guests can turn sound on using the sound control.

The sample couple names, date and programme times are placeholders based on the reference preview, not confirmed event details.
