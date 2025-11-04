function Greetings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const username = user?.name || "User";

  const currentHour = new Date().getHours();
  let greetingMessage = "";

  if (currentHour < 12) greetingMessage = "Good Morning";
  else if (currentHour < 18) greetingMessage = "Good Afternoon";
  else greetingMessage = "Good Evening";

  return (
    <div className="greeting">
      <h1>
        {greetingMessage}, <span className="username">{username}!</span> 👋
      </h1>
    </div>
  );
}

export default Greetings;
