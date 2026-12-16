# LingoStart – Laptop Setup Guide for New Interns 💻✨

**Written by:** Mehek Murthuza (Lingotran LaunchPad intern)
**Based on:** My actual Day 1 setup (9 Dec 2026) + every error that humbled me after that

---

## 1. Introduction

Heyy new intern 👋 welcome to the team fr!

Okay so on Day 1 I had to set up my laptop for coding and ngl, I got stuck more than once 💀 So I made this guide so your Day 1 is lowkey smooth and not chaotic like mine.

**Who's this for?** Literally any new intern setting up their laptop for LaunchPad.

**By the end you'll have:**

- Git, Node.js, VS Code and Chrome installed and actually working
- Git knowing who you are (name + email)
- Your own GitHub repo, cloned on your laptop
- A list of errors I already suffered through, so you don't have to 🙏

---

## 2. System Requirements

- 💻 **Operating system:** I used a Windows 11 laptop, so this guide is written for Windows.
- 🌐 **Internet:** You'll need a working internet connection to download the tools and push your code to GitHub.
- 🔑 **Permissions:** You should be allowed to install apps on your laptop, otherwise the installers won't run.
- 👤 **Accounts:** You'll need a GitHub account. It's free, no cap.

> **Heads up:** this is just what I used. If the company has its own laptop rules, check with your mentor first.

---

## 3. Software and Tools

### 3.1 Git

- **What it is:** Basically a "save history" for your code. Mess up? You can go back. Lifesaver tbh.
- **Why you need it:** All your work goes to GitHub through Git.
- **Download from:** https://git-scm.com
- **Install:** Run the installer and just spam **Next**. The default settings are fine.
- **Check it worked:** Open a terminal and type:

```bash
git --version
```

If you see something like `git version 2.56.1`, you're good ✅

### 3.2 Node.js

- **What it is:** It lets you run JavaScript outside the browser, straight in the terminal. Kinda cool ngl.
- **Why you need it:** You'll run JS files with `node` and build servers with it later.
- **Download from:** https://nodejs.org (grab the **LTS** version, it's the stable one)
- **Install:** Run the installer, keep the defaults.
- **Check it worked:**

```bash
node --version
npm --version
```

Both should print a version (mine was `v26.14.0` for Node).

### 3.3 Visual Studio Code (VS Code)

- **What it is:** The code editor. This is where you'll be living now 😭
- **Why you need it:** It has a built-in terminal AND a Markdown preview, so it's an all-in-one situation.
- **Download from:** https://code.visualstudio.com
- **Install:** Run the installer. If you see **"Add to PATH"**, tick it.
- **Check it worked:** Open VS Code and press **Ctrl + `** (the key under Esc) to open the terminal inside it.

### 3.4 Google Chrome

- **What it is:** The browser, you know this one.
- **Why you need it:** To open and test your web pages, and to use DevTools to hunt down bugs 🐛
- **Download from:** https://www.google.com/chrome
- **Check it worked:** Right-click any page and click **Inspect**. If a DevTools panel pops up, you're set.

---

## 4. Step-by-Step Laptop Setup

### Step 1: Install all the tools

- **Objective:** Get Git, Node.js, VS Code and Chrome on your laptop.
- **Action:** Install them in this order: Chrome → Git → Node.js → VS Code (see section 3).
- **Expected result:** All four apps are installed.
- **Verify:** Run `git --version` and `node --version`. Both should show a version.

### Step 2: Tell Git who you are

- **Objective:** So your name shows up on everything you save (main character energy).
- **Action:** In the terminal, type these two lines with YOUR name and email:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

- **Expected result:** Nothing prints. That's normal, don't panic 😌
- **Verify:**

```bash
git config --global --list
```

Your name and email should be in the list.

> 💡 Use the **same email** as your GitHub account, trust me.

### Step 3: Create a GitHub account

- **Objective:** Get a place online to store your code.
- **Action:** Go to https://github.com, hit **Sign up**, and follow the steps.
- **Expected result:** You can log in and see your profile.
- **Verify:** Open `https://github.com/your-username` and your profile should show up.

### Step 4: Create your repository

- **Objective:** Make your project folder on GitHub.
- **Action:** On GitHub, click **+** (top right) → **New repository**. Give it a name, tick **Add a README file**, and click **Create repository**.
- **Expected result:** A shiny new repo page with a README.
- **Verify:** You can see `README.md` on the repo page.

### Step 5: Make a projects folder on your laptop

- **Objective:** Keep all your stuff in one place (no messy desktop pls 😭).
- **Action:** Make a folder at `Documents\projects`.
- **Expected result:** An empty `projects` folder.
- **Verify:** You can open it in File Explorer.

### Step 6: Clone the repository

- **Objective:** Copy your GitHub repo onto your laptop.
- **Action:** On the repo page, click the green **Code** button and copy the HTTPS link. Then in the terminal:

```bash
cd Documents/projects
git clone https://github.com/your-username/your-repo.git
```

- **Expected result:** A new folder with your repo's name appears in `projects`.
- **Verify:** Open the folder, and `README.md` should be inside.

### Step 7: Open the project in VS Code

- **Objective:** Time to actually work.
- **Action:** In VS Code, click **File → Open Folder** and pick your repo folder.
- **Expected result:** Your files show up in the left sidebar.
- **Verify:** Click `README.md`, then press **Ctrl + Shift + V** to see the pretty preview.

### Step 8: Make your first push

- **Objective:** Check that saving to GitHub actually works.
- **Action:** Change one line in `README.md`, save it (**Ctrl + S**), then in the terminal:

```bash
git add README.md
git commit -m "My first commit"
git push
```

- **Expected result:** The terminal shows your changes going up to GitHub.
- **Verify:** Refresh your repo on GitHub and your change should be there. First push = W 🏆

---

## 5. Development Environment Setup

**VS Code**
- Open the terminal inside VS Code with **Ctrl + `**, so there's no need for 10 different windows.
- Preview any Markdown file with **Ctrl + Shift + V**.

**Git and GitHub**
- `git config --global` is a **one-time thing** per laptop.
- The daily routine is `git pull` → do your work → `git add` → `git commit` → `git push`. Repeat. That's the whole vibe.

**Terminal commands I use the most**

- 📂 `cd folder-name` takes you inside a folder.
- ⬅️ `cd ..` takes you back one folder.
- 👀 `git status` shows you which files changed. Use this a LOT fr.
- ⬇️ `git pull` gets the latest changes from GitHub onto your laptop.
- ▶️ `node file.js` runs a JavaScript file right in the terminal.

**Folder organisation**
- I keep **one main repo** for the whole internship and make a **new folder for each day's task** inside it (like `day8-lingoprobe/`, `day9/`).
- Way cleaner than making a new repo every single day. Learned that the hard way 💀

---

## 6. Verification Checklist

- ✅ When you type `git --version`, it should show a version number.
- ✅ When you type `node --version`, it should show a version number.
- ✅ When you type `npm --version`, it should show a version number too.
- ✅ `git config --global --list` should show your name and email.
- ✅ You should be able to log in to GitHub without any issues.
- ✅ Your repo should be cloned inside `Documents\projects`.
- ✅ Your repo folder should open in VS Code with all the files in the sidebar.
- ✅ Your first push should show up on your GitHub repo page.
- ✅ DevTools should open in Chrome (right-click → Inspect or Ctrl + Shift + I).

If all of these work, you're basically ready to go 🚀

---

## 7. If Something Goes Wrong 😵‍💫

These are **real errors that happened to me**. Learn from my pain fr.

### Error 1: F12 doesn't open DevTools

- **What happened:** I kept pressing **F12** in Chrome and... nothing. Literally nothing.
- **Why:** On my laptop, F12 just doesn't work as the DevTools key. On some laptops the F-keys need **Fn** too.
- **How I found it:** DevTools wouldn't open with F12, but right-click → Inspect worked fine.
- **Fix:** Use **Ctrl + Shift + I**, or right-click the page → **Inspect**.
- **Prevent it:** Just memorize Ctrl + Shift + I. It works everywhere, no drama.
- **Check it's fixed:** The DevTools panel opens on the side of the page.

### Error 2: I made `style.css` as a FOLDER 💀

My CSS wasn't working because I clicked **New Folder** instead of **New File**, so `style.css` became a folder (it had a folder icon 💀).

**Fix:** Delete that empty folder, click **New File** and name it `style.css` again. Always check the icon first ✅

### Error 3: Push rejected after editing on GitHub

- **What happened:** `git push` failed and said **"Updates were rejected"** 😐
- **Why:** I had edited the README on the GitHub website, so GitHub had a change my laptop didn't know about.
- **How I found it:** The terminal literally said `[rejected]` and told me to use `git pull`.
- **Fix:**

```bash
git pull
git push
```

- **Prevent it:** Always `git pull` before you start working, and don't edit the same file on GitHub and on your laptop.
- **Check it's fixed:** `git push` goes through without errors and your change shows up on GitHub.

### Error 4: "Your local changes would be overwritten by checkout"

- **What happened:** I tried to switch branches and Git just said no 🙅‍♀️
- **Why:** I had a file with unsaved changes (it changed after I ran `npm install`), and the other branch had a different version of it.
- **How I found it:** The terminal showed the file name (`package-lock.json`) and said **Aborting**.
- **Fix:** Before switching branches, **commit** your changes:

```bash
git add .
git commit -m "Save my work"
```

or ask your mentor before using `git stash`, because it hides your changes until you bring them back.
- **Prevent it:** Run `git status` before switching branches. If it shows changed files, deal with them first.
- **Check it's fixed:** `git checkout branch-name` works without errors.

---

## 8. Common Troubleshooting

| Problem | What to try |
|---|---|
| `git` or `node` is "not recognized" | Close and reopen the terminal (or VS Code) after installing. Classic. |
| `git push` asks you to log in | Just sign in to GitHub in the pop-up window. |
| Your page doesn't change in Chrome | Did you save? **Ctrl + S**, then refresh with **Ctrl + R** 😅 |
| "No such file or directory" | You're in the wrong folder. `cd` into your project folder. |

---

## 9. Final Setup Checklist

- [ ] Chrome installed
- [ ] Git installed and set up with my name and email
- [ ] Node.js and npm installed
- [ ] VS Code installed and the terminal opens inside it
- [ ] GitHub account created
- [ ] Repo created and cloned into `Documents\projects`
- [ ] First commit pushed to GitHub
- [ ] I know the fixes for the 4 errors above

---

## 10. Conclusion

If everything's ticked, congrats bestie, your laptop is officially ready 🎉

You can now:

- write code in VS Code,
- run JavaScript with Node,
- save your work with Git and push it to GitHub,
- and fix the most common beginner errors yourself.

And if you still get stuck? Totally normal, I did too (a lot 😭). Read the error slowly, Google the exact error message, and ask your mentor. You got this! 💪
