function Survey() {
    // Click event
    const handleClick = () => {
        alert("You clicked the button!");
    };

    // Change event
    const handleChange = (event) => {
        const value = event.target.value;
        const label = event.target.labels[0];
        let correct = false;
        console.log(value);
        if (value === "42" || value === "*") {
            alert("You did it! You can give the answer in 2 different ways.");
            correct=true;
        }
        label.classList.toggle("animate-rainbow", correct);
        label.classList.toggle("[text-shadow:0_0_8px_currentColor]", correct);

    };

    // Submit event
    const handleSubmit = (event) => {
        event.preventDefault(); // stop page reload

        const form = event.target;
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();

        // Validation
        if (name === "") {
            alert("Please enter your name.");
            return;
        }
        if (name.length < 2) {
            alert("Your name must be at least 2 characters long.");
            return;
        }
        if (email === "") {
            alert("Please enter your email.");
            return;
        }
        if (!email.includes("@")) {
            alert("Your email must include the @ character.");
            return;
        }
        if (message === "") {
            alert("Please enter a message.");
            return;
        }
        if (message.length < 5) {
            alert("Your message must be at least 5 characters long.");
            return;
        }

        console.log({ name, email, message });
        alert("Thanks for completing the survey!");
        form.reset();
    };

    return (
        <section id="survey" className="px-6 py-10">
            <h2 className="mb-6 text-center text-3xl font-bold">Survey</h2>

            <div className="mx-auto mb-8 flex max-w-md flex-col gap-4">
                <button type="button" onClick={handleClick}>Click me</button>

                <div className="flex flex-col gap-1">
                    <label htmlFor="secret">Answer to the Ultimate Question of Life, the Universe, and Everything</label>
                    <input id="secret" name="secret" type="text" onChange={handleChange} />
                </div>
            </div>

            <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" type="text" />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="text" />
                </div>

                <div className="flex flex-col gap-1">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows="4" />
                </div>

                <button type="submit" name="submit">Submit</button>
            </form>
        </section>
    );
}

export default Survey;
