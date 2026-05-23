const lessonsData = [
  {
    id: 1,
    title: "Introduction to CMD",
    commands: [
      {
        name: "echo",
        description: "Displays a message on the screen.",
        example: "echo Hello, World!",
        output: "Hello, World!"
      },
      {
        name: "help",
        description: "Displays help information for commands.",
        example: "help",
        output: "For more information on a specific command, type HELP command-name"
      }
    ]
  },
  {
    id: 2,
    title: "Navigation",
    commands: [
      {
        name: "pwd",
        description: "Prints the current working directory.",
        example: "pwd",
        output: "/home/user"
      },
      {
        name: "ls",
        description: "Lists directory contents.",
        example: "ls",
        output: "file1.txt file2.txt folder1/"
      },
      {
        name: "cd",
        description: "Changes the current directory.",
        example: "cd folder1",
        output: ""
      }
    ]
  },
  {
    id: 3,
    title: "File & Folder Management",
    commands: [
      {
        name: "mkdir",
        description: "Creates a new directory.",
        example: "mkdir newfolder",
        output: ""
      },
      {
        name: "rmdir",
        description: "Removes an empty directory.",
        example: "rmdir newfolder",
        output: ""
      },
      {
        name: "del",
        description: "Deletes one or more files.",
        example: "del file.txt",
        output: ""
      },
      {
        name: "touch",
        description: "Creates an empty file.",
        example: "touch newfile.txt",
        output: ""
      }
    ]
  },
  {
    id: 4,
    title: "Viewing Files",
    commands: [
      {
        name: "cat",
        description: "Displays the contents of a file.",
        example: "cat file.txt",
        output: "This is the content of file.txt"
      },
      {
        name: "type",
        description: "Displays the contents of a text file.",
        example: "type file.txt",
        output: "This is the content of file.txt"
      },
      {
        name: "more",
        description: "Displays output one screen at a time.",
        example: "more file.txt",
        output: "This is the content of file.txt"
      }
    ]
  },
  {
    id: 5,
    title: "Copy, Move, and Find",
    commands: [
      {
        name: "cp",
        description: "Copies files or directories.",
        example: "cp file1.txt file2.txt",
        output: ""
      },
      {
        name: "mv",
        description: "Moves or renames files or directories.",
        example: "mv file1.txt file2.txt",
        output: ""
      },
      {
        name: "find",
        description: "Searches for files in a directory hierarchy.",
        example: "find . -name '*.txt'",
        output: "./file1.txt ./file2.txt"
      }
    ]
  },
  {
    id: 6,
    title: "System Information",
    commands: [
      {
        name: "whoami",
        description: "Displays the current username.",
        example: "whoami",
        output: "user"
      },
      {
        name: "date",
        description: "Displays the current date and time.",
        example: "date",
        output: "Mon Oct 30 14:30:00 UTC 2023"
      },
      {
        name: "hostname",
        description: "Displays the system's hostname.",
        example: "hostname",
        output: "mycomputer"
      }
    ]
  },
  {
    id: 7,
    title: "Command Operators",
    commands: [
      {
        name: ">",
        description: "Redirects output to a file.",
        example: "echo Hello > output.txt",
        output: ""
      },
      {
        name: "|",
        description: "Pipes the output of one command to another.",
        example: "ls | grep txt",
        output: "file1.txt file2.txt"
      },
      {
        name: "&&",
        description: "Executes commands sequentially.",
        example: "mkdir test && cd test",
        output: ""
      }
    ]
  },
  {
    id: 8,
    title: "Permissions & Environment",
    commands: [
      {
        name: "chmod",
        description: "Changes file permissions.",
        example: "chmod 755 script.sh",
        output: ""
      },
      {
        name: "chown",
        description: "Changes file owner and group.",
        example: "chown user:group file.txt",
        output: ""
      },
      {
        name: "export",
        description: "Sets environment variables.",
        example: "export PATH=$PATH:/new/path",
        output: ""
      }
    ]
  },
  {
    id: 9,
    title: "Power Commands",
    commands: [
      {
        name: "sudo",
        description: "Executes a command as another user (usually root).",
        example: "sudo apt update",
        output: ""
      },
      {
        name: "shutdown",
        description: "Shuts down the system.",
        example: "shutdown now",
        output: "System is shutting down..."
      },
      {
        name: "kill",
        description: "Terminates a process.",
        example: "kill 1234",
        output: ""
      },
      {
        name: "history",
        description: "Displays command history.",
        example: "history",
        output: "1  ls\n2  pwd\n3  echo hello"
      }
    ]
  },
  {
    id: 10,
    title: "Practice Challenges",
    commands: [
      {
        name: "Practice Task 1",
        description: "Create a directory called 'practice', navigate into it, and create a file called 'hello.txt' with the content 'Hello, World!'.",
        example: "mkdir practice && cd practice && echo 'Hello, World!' > hello.txt",
        output: ""
      },
      {
        name: "Practice Task 2",
        description: "List all files in the current directory, then display the contents of 'hello.txt'.",
        example: "ls && cat hello.txt",
        output: "hello.txt\nHello, World!"
      },
      {
        name: "Practice Task 3",
        description: "Copy 'hello.txt' to 'copy.txt', then delete the original file.",
        example: "cp hello.txt copy.txt && rm hello.txt",
        output: ""
      }
    ]
  }
];

module.exports = lessonsData;
