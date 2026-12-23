# Kancil Dash

An original 3-lane runner with 104 characters, a skateboard and five worlds. Plays in the browser on Android, iPhone and desktop.

- **Solo / Same phone:** work offline after the first visit.
- **Race online:** up to 6 phones share a room code, and anyone who is out can watch the rest. Positions are relayed through free public MQTT servers, so use a nickname rather than your full name.

Plain HTML and JavaScript, no build step. Voice chat goes directly between players in the same room (set up by the free PeerJS service) and is off until you turn it on. Uses [PeerJS](https://peerjs.com) (MIT), [three.js](https://threejs.org) (MIT) and the Bagel Fat One font (OFL).
