// Terminal simulation logic
document.addEventListener('DOMContentLoaded', function() {
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');

  // Simulated command responses
  const commandResponses = {
    'echo': (args) => args.join(' '),
    'pwd': () => '/home/user',
    'ls': () => 'file1.txt file2.txt folder1/',
    'dir': () => 'file1.txt file2.txt folder1/',
    'cd': (args) => args.length > 0 ? `Changed directory to ${args[0]}` : 'cd: missing argument',
    'mkdir': (args) => args.length > 0 ? `Directory '${args[0]}' created` : 'mkdir: missing operand',
    'rmdir': (args) => args.length > 0 ? `Directory '${args[0]}' removed` : 'rmdir: missing operand',
    'del': (args) => args.length > 0 ? `Deleted '${args[0]}'` : 'del: missing operand',
    'rm': (args) => args.length > 0 ? `Removed '${args[0]}'` : 'rm: missing operand',
    'touch': (args) => args.length > 0 ? `File '${args[0]}' created` : 'touch: missing operand',
    'cat': (args) => args.length > 0 ? `Contents of ${args[0]}:\nThis is a sample file content.` : 'cat: missing operand',
    'type': (args) => args.length > 0 ? `Contents of ${args[0]}:\nThis is a sample file content.` : 'type: missing operand',
    'more': (args) => args.length > 0 ? `Contents of ${args[0]}:\nThis is a sample file content.` : 'more: missing operand',
    'cp': (args) => args.length >= 2 ? `Copied '${args[0]}' to '${args[1]}'` : 'cp: missing file operand',
    'mv': (args) => args.length >= 2 ? `Moved '${args[0]}' to '${args[1]}'` : 'mv: missing file operand',
    'find': (args) => './file1.txt\n./file2.txt\n./folder1/',
    'whoami': () => 'user',
    'date': () => new Date().toString(),
    'hostname': () => 'mycomputer',
    'help': () => 'For more information on a specific command, type HELP command-name',
    'history': () => '1  ls\n2  pwd\n3  echo hello',
    'chmod': (args) => args.length >= 2 ? `Changed permissions of '${args[1]}'` : 'chmod: missing operand',
    'chown': (args) => args.length >= 2 ? `Changed ownership of '${args[1]}'` : 'chown: missing operand',
    'export': (args) => args.length > 0 ? `Exported ${args.join('=')}` : 'export: missing operand',
    'sudo': (args) => `Executed '${args.join(' ')}' with superuser privileges`,
    'shutdown': () => 'System is shutting down...',
    'kill': (args) => args.length > 0 ? `Killed process ${args[0]}` : 'kill: missing operand'
  };

  function executeCommand(command) {
    const parts = command.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (commandResponses[cmd]) {
      return commandResponses[cmd](args);
    } else {
      return `Command '${cmd}' not found. Type 'help' for available commands.`;
    }
  }

  function addToOutput(text) {
    const div = document.createElement('div');
    div.textContent = text;
    terminalOutput.appendChild(div);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  terminalInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      const command = terminalInput.value;
      if (command.trim() !== '') {
        // Add command to output
        addToOutput('$ ' + command);

        // Execute command and add response
        const response = executeCommand(command);
        if (response) {
          addToOutput(response);
        }

        // Add new prompt
        addToOutput('$ ');

        // Clear input
        terminalInput.value = '';
      }
    }
  });

  // Focus on input when clicking on terminal
  document.getElementById('terminal').addEventListener('click', function() {
    terminalInput.focus();
  });
});
