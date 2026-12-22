# Vibe Coding – Course Summary

> **Source:** `Vibe_Coding-1_(bb).docx` *(adapted for Antigravity)*

---

## 1. What Is This Course Trying to Teach?

This course teaches you how to build apps and automate tasks using AI agents without needing to know programming.

You explain what you want in plain English. The AI agent creates or changes files, runs the application, finds errors, and fixes them. Your job is to guide the agent and check its work. This approach is called **Vibe Coding**.

---

## 2. Important Concepts Explained in the Course

### 1. Chatbot vs AI Agent
- **Chatbot:** Gives you code or instructions. You must copy, run, and test them yourself.
- **AI Agent:** Directly works on your computer, creates files, runs code, and fixes errors.
- **Main idea:** Give the agent a task and check the final result.

### 2. Understanding the Tools
The course introduces four tools:
- **Antigravity:** An AI agent workspace and control panel to manage AI agents, projects, conversations, files, and terminal.
- **Claude Code:** An AI coding agent from Anthropic.
- **Codex:** An AI coding agent from OpenAI.
- **OpenCode:** An open-source agent that can connect to different AI models.

> **Remember:** Antigravity manages the workspace and agents; the agents do the actual work.

### 3. Project, Thread, and Environment
These are three basic terms used in Antigravity:
- **Project:** A folder containing your app and its files.
- **Thread:** A separate conversation with an AI agent about a task.
- **Environment:** The workspace where the agent works on project files.

> **Important rule:** One task = One thread. Start a fresh thread when a task is completed.

### 4. Choosing the Right Project Idea
Start with a small project that:
- Solves a problem you personally have.
- Has only one user initially.
- Runs on your computer.
- Can be explained in one minute.

**Examples:** Habit tracker, expense tracker, workout schedule, or personal website.

### 5. Writing Clear Prompts
The quality of the result depends heavily on how clearly you explain the task.

Instead of saying *"Make it look good"*, explain exactly what you want changed.

- **Example:** *"The Add button is too small. Make it bigger and use a contrasting colour."*

**Important techniques:**
- Give one task per message.
- Explain what is wrong and what you expect.
- Share screenshots when necessary.
- Ask the agent for a plan before making major changes.

### 6. Creating an App Step by Step
The recommended process is:
1. Choose an idea.
2. Create a project.
3. Write a specification (`SPEC.md`).
4. Ask the AI agent to prepare a plan.
5. Review and approve the plan.
6. Build one stage at a time.
7. Test the result.
8. Request improvements.

The course uses a **habit tracker app** as its practical example.

### 7. Handling Errors
When something goes wrong:
- Give the agent the complete error message.
- Explain what you were doing.
- Describe what you expected and what actually happened.
- Share a screenshot if useful.
- If two attempts fail, stop and try a new thread, another agent, or rollback.

> Don't blindly ask the agent to rewrite the entire application.

### 8. Git and Version Control
Git helps you save your project's progress and return to an earlier working version.

Three important terms:
- **Commit:** Saves the current state of the project.
- **Branch:** Creates a separate line of work.
- **Rollback:** Returns the project to an earlier saved state.

> **Main rule:** Whenever something works correctly, commit it.

### 9. `AGENTS.md`
This is a file containing permanent instructions for AI agents working on your project.

It can explain:
- What the application does.
- How to start and test it.
- Project folder structure.
- Rules the agent must follow.

It prevents you from repeating the same instructions in every conversation.

### 10. Multiple AI Agents and Worktree
You can use multiple agents to work on different tasks simultaneously:
- Each task should have a separate **Worktree** (separate project copy).
- Give agents independent tasks.
- Check each result separately.
- Merge completed work into the main project.
- Start with two or three agents rather than too many.

**Example:** One agent creates a dark theme while another creates a data-export feature.

### 11. Skills
A **Skill** is a reusable set of instructions that teaches an agent how to perform a particular task.

**Examples:**
- Creating Word documents.
- Working with Excel.
- Preparing reports.
- Checking an application before saving changes.

> `AGENTS.md` contains general project rules; **Skills** contain instructions for specific tasks.

### 12. AI Agent and Browser Automation
Agents can also work inside browsers to:
- Open websites.
- Collect information.
- Compare data.
- Fill forms.
- Perform browser-based tasks.

> **Important safety rule:** Always check before allowing an agent to send messages, delete information, make payments, or submit forms.

### 13. Working with Files and Folders
AI agents can do more than build applications. They can also:
- Organise files.
- Rename documents.
- Combine Excel sheets.
- Extract information from PDFs.
- Convert Word files into PDFs.
- Find duplicate files.
- Create reports.

> **Safety rule:** Work on copies, test with a few files first, and keep original files unchanged.

### 14. Security and Permissions
The course teaches you to:
- Never share passwords or verification codes in AI chats.
- Avoid giving unnecessary permissions.
- Check which account the agent is using.
- Confirm important actions before execution.
- Avoid sharing confidential company or customer data without approval.

---

## 3. The Complete Workflow You Should Remember

**Vibe Coding – Basic Process**
1. **Idea** – Choose a small problem to solve.
2. **Specification** – Explain what you want to build.
3. **Planning** – Ask the AI agent to prepare a plan.
4. **Building** – Develop the app step by step.
5. **Testing** – Check whether everything works.
6. **Improving** – Tell the agent what to change.
7. **Commit** – Save each successful stage using Git.
8. **Review** – Ask another agent to check important work.

---

## 4. What You Will Learn After Completing This Course

You should understand how to:
1. Build a basic working application using AI agents.
2. Use Antigravity, Claude Code, Codex, and OpenCode.
3. Write effective prompts for AI agents.
4. Create specifications and development plans.
5. Test applications and fix errors.
6. Save and manage changes using Git.
7. Use multiple agents simultaneously.
8. Automate browser and file-related tasks.
9. Apply basic security and safety practices.
