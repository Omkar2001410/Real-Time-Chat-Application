//  var ws = new WebSocket("ws://localhost:8000/ws");
// ws.onmessage = function(event) {
//                 var messages = document.getElementById('messages')
//                 var message = document.createElement('li')
//                 var content = document.createTextNode(event.data)
//                 message.appendChild(content)
//                 messages.appendChild(message)
//             };
// function sendMessage(event) {
//                 var input = document.getElementById("messageText")
//                 ws.send(input.value)
//                 input.value = ''
//                 event.preventDefault()
//             }

let username = "";
    let socket;

    const chatBox = document.getElementById("chat-box");
    const chatForm = document.getElementById("chat-form");
    const messageInput = document.getElementById("message");

    // Show modal on load
    const usernameModal = new bootstrap.Modal(document.getElementById("usernameModal"));
    usernameModal.show();

    document.getElementById("joinBtn").addEventListener("click", () => {
      const input = document.getElementById("usernameInput").value.trim();
      if (input) {
        username = input;
        usernameModal.hide();

        // Connect WebSocket
        socket = new WebSocket("ws://127.0.0.1:8000/ws");

        socket.onopen = () => {
          appendMessage("🟢 Connected as " + username);
        };

        socket.onmessage = (event) => {
          appendMessage(event.data);
        };

        socket.onclose = () => {
          appendMessage("🔴 Disconnected from server");
        };
      }
    });

    // Send message
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = messageInput.value.trim();
      if (msg && socket && socket.readyState === WebSocket.OPEN) {
        const fullMsg = username + ": " + msg;
        socket.send(fullMsg);
        messageInput.value = "";
      }
    });

    function appendMessage(msg) {
      const div = document.createElement("div");
      div.textContent = msg;
      chatBox.appendChild(div);
      chatBox.scrollTop = chatBox.scrollHeight;
    }