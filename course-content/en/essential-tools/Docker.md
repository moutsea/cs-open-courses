# Docker

## Description

Docker packages applications and dependencies into images and runs them as containers, making environments easier to reproduce across machines.

## Why Docker

Setting up dependencies for software written by others is often the slowest part of trying a project. Virtual machines isolate an entire operating system, which is heavy when only one application's environment is needed. [Docker](https://www.docker.com/) packages an application with its runtime dependencies into an image and runs it as a container. Containers share the host OS kernel rather than booting a separate system, so the same image can run across platforms with a more consistent environment.

## How to learn Docker

The [official Docker documentation](https://docs.docker.com/) is the primary reference. Docker Desktop provides a graphical interface on supported desktop systems for running containers, inspecting images, and managing volumes; command-line users can work with Docker Engine directly.

Learners who want to understand container internals can study [rubber-docker](https://github.com/PKUFlyingPig/rubber-docker), which implements a small container runtime. The [KodeKloud Docker for the Absolute Beginner](https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner/) course covers basic functionality through hands-on exercises and offers a free cloud practice environment; related cloud courses such as Kubernetes on the same platform are paid and include a corresponding lab environment.

Practical checkpoints and pitfalls:

- Confirm that the Docker client and daemon work, then pull and run a small image before building a custom `Dockerfile`.
- Build an image from a `Dockerfile`, run it, and check that files in the container's writable layer disappear when the container is removed. Plain `docker rm` keeps anonymous volumes by default, including those created from an image's `VOLUME` declaration. For persistent data, use a named volume or bind mount.
- Distinguish images (read-only templates) from containers (running instances). On Windows and macOS, also check file-sharing permissions when mounting host directories and confirm the container image architecture matches the host.

*Resource check: 2026-12-21*
