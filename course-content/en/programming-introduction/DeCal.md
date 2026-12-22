# UCB: Sysadmin DeCal

## Course Introduction

- Offered by: UCB
- Prerequisites: None (interest in Linux systems; some CS background helpful)
- Programming Language: Shell
- Difficulty: 🌟🌟🌟
- Class Hour: 20 hours

UC Berkeley's OCF Sysadmin DeCal is a 12-week, 2-unit Linux systems administration course built around weekly hands-on labs.

### Overview

Resource check: 2026-12-21. This page follows the Fall 2026 offering (Weeks 0–11) published by the Open Computing Facility at https://decal.ocf.berkeley.edu/ and its linked syllabus and lab pages. The course aims to give learners comfortable use of GNU/Linux, an understanding of how processes, daemons, and filesystems work together, basic Linux networking, system security, and practical administration experience. The 2026 schedule covers UNIX and Linux history, free and open-source software, core shell and shell scripting with Vim and tmux, package management, processes and systemd services, networking, web servers, security fundamentals with GnuPG, Git and backups, Docker, Nix, and an optional Kubernetes lab. No textbook is specified; the weekly lab pages provide the readings and exercises.

Access checked 2026-12-21: the course website, schedule, lecture slides, and Labs 0–11 are public under CC BY-NC-SA 4.0, and the lab starter files are on GitHub at https://github.com/0xcf/decal-labs. The course is a 2-unit pass/no-pass DeCal; completing Lab 0 is required to apply, and 10 completed labs are required for credit. Ed, Gradescope, OCF accounts, and Berkeley CalNet virtual machines require enrollment or Berkeley affiliation. External learners can complete most labs on their own local or cloud Linux VM. [OverTheWire Bandit](https://overthewire.org/wargames/bandit/) is a separate free practice range for shell and permission drills, not part of the official DeCal schedule.

## Weekly Self-Study Plan

This 11-week sequence follows the Fall 2026 lecture and lab order. Set up a Linux VM before Week 1; the official course is synchronous, while this schedule is a self-paced study order.

### Week 1: UNIX, Linux, and the shell

- **Topic:** History of UNIX and Linux, free and open-source software, shell navigation, file permissions, and archives.
- **Practice:** Complete the Lab 1 shell exercises on a Linux machine: inspect permissions with `ls -l`, search a large file with context controls, extract a `.tgz` archive, and change execute permission on a script.
- **Checkable output:** A terminal log or written answers showing the `pwd`/permission concepts, the recovered hidden message, the working `chmod` command, and a file written from the shell.

### Week 2: Core shell and shell scripting

- **Topic:** Bash scripting, pipelines, redirection, text processing, Vim basics, and tmux.
- **Practice:** Complete the Vim questions and use the provided skeleton for the [Lab 2 phonebook assignment](https://decal.ocf.berkeley.edu/labs/2/#scripting-lab-assignment). The introduction to tmux is optional.
- **Checkable output:** Save a runnable `phonebook` script and your answers on Vim modes. Use `new` to add two numbers under the same name and an entry under a different name. Check that `list` shows all entries, `lookup` returns both numbers for the first name, and `remove` deletes all entries for that name while leaving the other entry. Run `clear` followed by `list` and verify that it prints `phonebook is empty`.

### Week 3: Packages and packaging

- **Topic:** Package repositories, installing and querying packages, building or packaging software, and dependency basics.
- **Practice:** Complete Exercises 1–3 of [Lab 3](https://decal.ocf.berkeley.edu/labs/3/#exercise-1-compiling-and-packaging) on the VM.
- **Checkable output:** Record the commands for compiling `hellopenguin` and building and installing its `.deb`. Verify that the installed program prints `Hello Penguin!` and explain how its installation directory affects running it by name. Identify the missing dependency reported when installing `ocfspy` and record the password the program prints after the fix. Name the Debian package you downloaded and extracted, list its dependencies and where they are declared, and explain the purpose of an additional directory or why none is needed. Note one other finding from the inspection.

### Week 4: Processes and services

- **Topic:** Process hierarchy, orphan processes, `systemd` units, service control, and debugging a failing service.
- **Practice:** Complete Lab 4 on the VM. Create and start `toy.service`, check its status, deliberately crash it, and inspect the logs. For [questions 4–5](https://decal.ocf.berkeley.edu/labs/4/#crash-the-service), edit the `[Service]` section to add `Restart=always` and `RestartSec=10`, then run `sudo systemctl daemon-reload`.
- **Checkable output:** Record the command used to crash the service. Start it and crash it again after the reload. Use timestamps in `journalctl` and `systemctl status toy.service` to verify that the service becomes active automatically after about 10 seconds. Save the final `toy.service` and the verification output.

### Week 5: Introduction to networking

- **Topic:** IP addressing, DNS, ports, common network tools, and connectivity troubleshooting on Linux.
- **Practice:** Complete the short-answer questions and the [Lab 5 Programming Exercise](https://decal.ocf.berkeley.edu/labs/5/#programming-exercise) on the VM.
- **Checkable output:** Short-answer responses and two shell scripts. Verify that `is_on.sh` pings its host argument once and prints only `OK` or `Host is not reachable`. Check that `mac.sh` extracts the `ens3` MAC address from `ip` output.

### Week 6: Web servers

- **Topic:** HTTP basics, static and dynamic web servers, configuration files, and log inspection.
- **Practice:** Follow [Lab 6](https://decal.ocf.berkeley.edu/labs/6/) on the VM. Inspect the Apache setup, configure a local DNS zone in BIND9, then proxy the lab workers through HAProxy and enable per-backend health checks.
- **Checkable output:** For 2a–2d, record the BIND9 service status command, explain why a lookup without `@localhost` can work when the local service is down, and save the records added to `db.example.com` with their `dig @localhost` queries and results. For 3a–3f, save the HAProxy frontend and backend additions, identify the balancing algorithm from repeated requests, and record the stats page colors after enabling health checks. Record how the stats and response pattern change when one backend stops, then capture the HTTP status or error when all backends stop.

### Week 7: Security fundamentals

- **Topic:** Symmetric and asymmetric cryptography, hashing, digital signatures, GnuPG key management, file permissions, and safe secret handling.
- **Practice:** Complete the [Lab 7 checkoff](https://decal.ocf.berkeley.edu/labs/7/#lab-checkoff) on the VM using the supplied files. Submit the answers on Gradescope if enrolled, or record them locally for self-study.
- **Lecture exercise:** Follow the [signatures walkthrough](https://decal.ocf.berkeley.edu/labs/7/#signatures) to sign a practice file and verify its signature.
- **Checkable output:** Record the decrypted contents of `file1.txt.gpg` and `file2.txt.gpg`, and answer how to import, export, and list keys in GnuPG. Record the MD5 of `file3.txt` and `SHA1(MD5(file3.txt))`. Explain what the permissions on `file4.txt` allow, capture the output after making `file5` executable and running it, and record the commands for taking ownership of `file6.txt`, making `file7.txt` readable only to you, making `file8.txt` readable only by root with no write permission, and making `file9.txt` readable to you while removing the previous owner's read access.

### Week 8: Version control and backups

- **Topic:** Git workflows, history inspection, remotes, and backup strategy.
- **Practice:** Complete Lab 8 Parts 1–3. Work on a Git branch and resolve a merge conflict, open a pull request from a fork, and answer the lab questions. A backup or restore drill is a self-designed extension.
- **Checkable output:** Enrolled students use Gradescope to submit the `git log` excerpt, the `git diff` command and output, the PR link, and their answers. Independent learners can self-check the same evidence using their own practice repository and written answers.

### Week 9: Containers with Docker

- **Topic:** Images, containers, interactive containers, Dockerfiles, and containerizing a web server.
- **Practice:** Verify Docker with `hello-world`, explore an interactive Ubuntu container, build the Missile and fortune images, and run three Apache containers.
- **Checkable output:** The fortune Dockerfile, a `docker images` listing with both builds, successful HTTP checks on ports 4000–4002, a `docker ps` listing of all three servers, and the command used to stop one.

### Week 10: Nix

- **Topic:** Nix expression syntax, declarative configuration, NixOS options, and configuring a service.
- **Practice:** Follow [Lab 10 §2.1](https://decal.ocf.berkeley.edu/labs/10/#21-basic-minecraft-configuration) on the NixOS VM. Read the [Minecraft EULA](https://www.minecraft.net/en-us/eula) and decide whether to accept it. If you accept, uncomment the example `services.minecraft-server` block in `configuration.nix` and add `eula = true` inside it. Then rebuild and restart the NixOS VM using the commands in §1.2.
- **Checkable output:** Save the NixOS configuration with all three changes from [§2.3](https://decal.ocf.berkeley.edu/labs/10/#23-extra-features): set the default game mode to Creative, enable the whitelist and add at least one player, and change the server version. Rebuild with these changes and verify the settings in the configuration and check that the service starts with `sudo journalctl -u minecraft-server`. You can do these checks without buying the client.

### Week 11: Kubernetes (optional)

- **Topic:** Pods, services, ingresses, `kind`, deployments, and Helm.
- **Practice:** Complete Lab 11 if time allows. Create a `kind` cluster and deploy a container. For [question 4](https://decal.ocf.berkeley.edu/labs/11/#extending-helm-deployments), configure the Helm deployment as `ocf-mocktail` in the `mocktail-space` namespace with at least three replicas. For [question 5](https://decal.ocf.berkeley.edu/labs/11/#choose-your-own-adventure), deploy a service of your choice and expose it so you can access it from outside the cluster on your computer.
- **Checkable output:** Keep the original Service output and answers comparing Kubernetes and Docker. For question 4, save your `values.yaml` if used and the Helm deployment commands. Capture `kubectl get deployments -A` showing `mocktail-space` and `kubectl get pods -A` showing 3 running `ocf-mocktail` Pods in that namespace. For question 5, record what you chose, the steps and commands used to install and expose it, and a screenshot of it working or an explanation of where and why you got stuck. Note one thing you learned.

## Labs and Practice Projects

Labs 0–11 are official DeCal materials; the course requires 10 completed labs, and Lab 11 is optional. Each lab is graded on completion and effort, with staff solutions released after the due date. External learners can complete the same labs on a personal Linux VM.

### Lab 1: Unix, the shell, and OSS (official)

- **Steps and output:** Obtain a Linux machine or VM, download the supplied archive, inspect files and permissions, locate hidden text and a secret in a large file, and edit permissions so a script runs.
- **Check:** Confirm `pwd`, archive extraction, hidden-file discovery, permission changes, and script execution each produce the documented result; compare against the staff solution when released.
- **Pitfalls:** Running destructive commands such as `rm -rf` without checking the current directory, editing files with the wrong tool, and forgetting that execute permission is separate from read permission.

### Lab 4: Processes and services (official)

- **Steps and output:** Write `toy.service`, control it with `systemctl`, and inspect the process tree with `htop` or `ps`. For [questions 4–5](https://decal.ocf.berkeley.edu/labs/4/#crash-the-service), record the command used to crash the service, then edit the `[Service]` section to add `Restart=always` and `RestartSec=10` and run `sudo systemctl daemon-reload`.
- **Check:** Start the service and crash it again. Use `journalctl` timestamps and `systemctl status toy.service` to verify that it becomes active automatically after about 10 seconds. Save the final `toy.service` and the verification output. Enrolled students upload the unit file to Gradescope.
- **Pitfalls:** Wrong `ExecStart` path, missing `[Install]` section, editing a unit without `systemctl daemon-reload`, and overlooking IPv6 or VPN connectivity requirements on the supplied VM.

### Lab 9: Containers with Docker (official)

- **Verify the installation.** Install Docker on the lab VM and run `docker run hello-world`. Check for `Hello from Docker!` before building any images. Follow the [official Lab 9 instructions](https://decal.ocf.berkeley.edu/labs/9/) and record the answers and outputs for Gradescope if you are enrolled.
- **Explore an interactive container.** Run `docker run -it ubuntu:latest`, check the default user with `whoami`, then exit with Ctrl+D and run the same command again. Compare the container IDs using `docker ps -a` to confirm that each run creates a new container.
- **Build the Missile image.** Put the provided `b10/missile.py` and the lab’s Fedora-based `Dockerfile` in the same build directory. The Dockerfile installs Python 3, `pyfiglet`, and `termcolor`. Run `docker build -t missile:latest .` there, then run `docker run missile:latest` without flags and record what happens when the opening animation runs.
- **Build the fortune image.** Write a separate `Dockerfile` based on `ubuntu:bionic`. Refresh the APT index and install `fortune` (provided by `fortune-mod` on Bionic) and `fortunes-min`. Set `/usr/games/fortune` as the default command and give the build its own tag. Check that the container prints a saying and exits when run without `-it`. Save the Dockerfile and capture `docker images` showing both your Missile and fortune images.
- **Run and stop three Apache containers.** Pull the `httpd` image and start three detached containers with `-d` and distinct `-p` mappings: `4000:80`, `4001:80`, and `4002:80`. On the Docker host, run `curl localhost:4000`, `curl localhost:4001`, and `curl localhost:4002`. All three must return the Apache default page. Capture `docker ps` while all three are running, and explain why instances of the same image have distinct IDs or names. Stop each one with `docker stop` using its ID or name. Record one stop command and run `docker ps` again to check that all three have stopped.
- **Pitfalls.** If you join the optional `docker` group, log out and back in before testing permissions. Keep the two Dockerfiles in separate build directories and include `missile.py` in the Missile build context. Use `HOST_PORT:CONTAINER_PORT` and check that all three host ports are free. Capture the running containers before stopping them.

### Suggested Self-Study Project (Not Official)

Build a small self-hosted service on a Linux VM: a static web page behind a configured web server, managed by a `systemd` unit, versioned in Git, backed up, and rebuilt from a Dockerfile or Nix configuration. This is a self-designed integration exercise, not an official DeCal project; the official course assessment is the lab set.

## Course Resources

- Course Website: [OCF Sysadmin DeCal](https://decal.ocf.berkeley.edu/)
- Course Videos: [Bilibili archive](https://www.bilibili.com/video/BV1rs4y1T7zJ/?share_source=copy_web) (community upload; the official site says lecture recordings are posted for enrolled students)
- Course Textbook: No specified textbook; weekly lab pages include readings
- Course Assignments: [Labs 1–11](https://decal.ocf.berkeley.edu/) and [lab starter files on GitHub](https://github.com/0xcf/decal-labs)
- Practice Range: [OverTheWire Bandit](https://overthewire.org/wargames/bandit/)
