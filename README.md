<p align="center">
  <picture>
    <!-- Si el usuario usa modo oscuro, muestra la del contorno blanco limpia -->
    <source media="(prefers-color-scheme: dark)" srcset="giraffe01.svg">
    <!-- Si usa modo claro, puedes aplicarle un filtro de silueta negra/oscura con CSS -->
    <img src="giraffe.svg" width="590" alt="Mascota Giraffile" style="filter: drop-shadow(0px 2px 5px rgba(0,0,0,0.3));">
  </picture>
</p>

<div align="center">

![GitHub stars](https://img.shields.io/github/stars/coffeetron832/Giraffile?style=social)
![Privacy](https://img.shields.io/badge/Privacy-Zero_Server-yellow)
![Version](https://img.shields.io/badge/version-2.7.0-yellow)
![License](https://img.shields.io/badge/license-MIT-yellow)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)

</div>

Giraffile is a **local privacy** tool designed to share files quickly and securely without relying on cloud servers. 

<h2>
  Why Giraffile?
</h2>
In today’s world, sharing a file often means handing it over to a large corporation, storing it on an external server, and losing control over who has access to it. Giraffile cuts out the middleman. 

By using your browser’s native storage capabilities (**IndexedDB**), files travel directly from your device to the recipient’s. Once the timer expires, the file is permanently destroyed.


## ❤️ Acknowledgements

This project would not have been possible without the ecosystem of open-source tools and the valuable contributions from the community.

### Technologies That Made It Possible
We are deeply grateful to the creators and maintainers of the key libraries that power the core of the application:
*   **[PeerJS](https://peerjs.com/):** For brilliantly facilitating direct P2P (*Peer-to-Peer*) connection architecture between browsers without the need for intermediate storage servers.
*   **[JSZip](https://stuk.github.io/jszip/):** For enabling efficient and transparent real-time multiple file compression directly on the user’s device.
*   **[QRCode.js](https://davidshimjs.github.io/qrcodejs/):** For the dynamic and clean generation of QR codes to facilitate reception and interoperability with mobile devices.

### Project Contributors
A very special thank you to the developers who dedicated their time and talent to improving the platform through their *pull requests*:

*   **[@Daniel Angel](https://github.com/danansa86):** Thanks to his significant contribution to the file transfer process and the tool’s architecture, he has played a key role in its development.
*   **[@RamVignesh B](https://github.com/ramvignesh-b):** For their valuable contribution to implementing the QR code to improve the tool's usability.


Thank you for helping the giraffe continue to protect everyone's privacy! 🦒


<h2>
  Try Giraffile v2.8.0
</h2>

Start sharing now: https://giraffile.pages.dev/

## Thank you for choosing Giraffile. We're happy to have reached 100 stars! (August 1, 2026)

*Developed by jahp / coffetron832 | Licensed under MIT.*
