function validateResponse1() {
	var answer = (document.getElementById('answer').value);
	if (answer == "Yes" || answer == "yes" || answer == "YES") {
		document.getElementById('results').innerHTML = "Correct!";
		} else {
		document.getElementById('results').innerHTML = "Incorrect. This is an example of a phishing email. If you look closely you will notice typos in words. There is also a sense of urgency that prompts you to take action. It is also worth noting to pay attention to the sender information at the top.";
		}
}
function validateResponse2() {
	var outcome = (document.getElementById('outcome').value);
	if (outcome == "No" || outcome == "no" || outcome == "NO") {
		document.getElementById('response').innerHTML = "Correct!";
		} else {
		document.getElementById('response').innerHTML = "Incorrect. This is a legit email. There is no sense of urgency in this email and the sender can be trusted. There are no typos or links to any external websites. It is also worth noting that the email addresses the person by their name.";
		}
}