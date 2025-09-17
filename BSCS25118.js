function Send()
{
    let input = document.getElementById("message").value.toLowerCase();
    let chat = document.getElementById("chat");

    let Msg = document.createElement("p");
    Msg.textContent = "You: " + input;
    chat.appendChild(Msg);

    let msgBot = document.createElement("p");
    msgBot.textContent = "Bot: " + reply(input);
    chat.appendChild(msgBot);

    document.getElementById("message").value = "";

}

function reply(input)
{
    if(input.includes("hello") || input.includes("hi"))
    {
        return "Hello! How can i help you today?";
    }

    else if(input.includes("how are you"))
    {
        return "I am fine, what about you?";
    }

    else if(input.includes("bye"))
    {
        return "Goodbye, have a great day!";
    }

    else
    {
        return "Invalid input.";
    }
}