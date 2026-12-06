# Personal Portfolio Website

Welcome to my personal portfolio! This website showcases my technical skills, educational background, projects, achievements, and professional profile.

## About the Project

This personal portfolio website is designed to present my profile as a Computer Science and Engineering student. It provides an overview of my technical knowledge, projects, and interests in software development and technology.

The website also includes a contact form that allows visitors, recruiters, and developers to connect with me through email.

## Features

- **Home Section:** Introduction and personal profile.
- **About Section:** Information about me and my background.
- **Education Section:** Academic qualifications.
- **Projects Section:** Overview of my academic and technical projects.
- **Skills Section:** Programming languages and technical skills.
- **Achievements Section:** Certifications and accomplishments.
- **Contact Section:** Contact form for communication.
- **Email Integration:** EmailJS integration for sending messages directly through the contact form.
- **Responsive Design:** User-friendly interface across different screen sizes.
- **Smooth Navigation:** Easy navigation between portfolio sections.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| EmailJS | Contact form email integration |
| Lucide Icons | Interface icons |
| Git & GitHub | Version control and source code management |
| Vercel | Website deployment |

## Project Structure

```text
personal-portfolio/
│
├── assets/
│   └── images/
│       └── profile.png
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## Contact Form Integration

The contact form is integrated with **EmailJS** to allow visitors to send messages directly through the website.

The integration includes:
- EmailJS Public Key initialization.
- Email service configuration.
- Email template configuration.
- Form validation.
- Success and error messages.

To configure EmailJS for your own project:

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Create an email service.
3. Create an email template with `name`, `email`, and `message` variables.
4. Add your EmailJS Public Key, Service ID, and Template ID to `script.js`.
5. Include the EmailJS browser library in `index.html`.

## Run Locally

Follow these steps to run the project on your computer:

1. Clone the repository:

```bash
git clone https://github.com/harshareddy05404-stack/personal-portfolio.git
```

2. Open the project folder:

```bash
cd personal-portfolio
```

3. Open the folder in Visual Studio Code.

4. Run `index.html` using the Live Server extension.

## Deployment

The portfolio is deployed using **Vercel**.

Every time updated code is pushed to the connected GitHub repository, Vercel can automatically build and deploy the latest changes.

## Live Website

[Visit My Portfolio](https://personal-portfolio-olive-xi-35.vercel.app)

## GitHub Repository

[View Source Code](https://github.com/harshareddy05404-stack/personal-portfolio)

## Author

**Harsha Vardhan Reddy**

Computer Science and Engineering Student

Interested in Python, SQL, Software Development, and Technology.

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.

**Thank you for visiting my portfolio!**
