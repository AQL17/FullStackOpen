```mermaid
sequenceDiagram
participant browser
participant server

browser ->> server : POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
Note right of browser : The new note data from the form is pushed to server 
activate server
Note left of server: Server prevents default of button and then adds the note to the existing json and redraws the notes fron JS
server --> browser : new note is seen in existing page without redirection
deactivate server


```