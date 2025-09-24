
    let currentTemplate = 'basic';

    const rolePresets = [
      'especialista em marketing digital',
      'professor universitário',
      'consultor de negócios',
      'desenvolvedor de software',
      'designer gráfico',
      'analista de dados',
      'copywriter',
      'gerente de projetos'
    ];

    const taskPresets = [
      'criar um plano de marketing para redes sociais',
      'escrever um artigo informativo sobre',
      'desenvolver uma estratégia de vendas',
      'criar um roteiro de apresentação',
      'analisar dados e fornecer insights',
      'revisar e melhorar um texto',
      'criar conteúdo educativo sobre',
      'desenvolver um cronograma de projeto'
    ];

    function selectTemplate(template) {
      currentTemplate = template;
      document.querySelectorAll('.template-btn').forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
    }

    function showRolePresets() {
      const role = document.getElementById('role');
      const randomRole = rolePresets[Math.floor(Math.random() * rolePresets.length)];
      role.value = randomRole;
    }

    function showTaskPresets() {
      const task = document.getElementById('task');
      const randomTask = taskPresets[Math.floor(Math.random() * taskPresets.length)];
      task.value = randomTask;
    }

    function validateFields() {
      const role = document.getElementById('role').value.trim();
      const task = document.getElementById('task').value.trim();
      
      let isValid = true;

      if (!role) {
        document.getElementById('roleError').style.display = 'block';
        isValid = false;
      } else {
        document.getElementById('roleError').style.display = 'none';
      }

      if (!task) {
        document.getElementById('taskError').style.display = 'block';
        isValid = false;
      } else {
        document.getElementById('taskError').style.display = 'none';
      }

      return isValid;
    }

    function generatePrompt() {
      if (!validateFields()) return;

      const role = document.getElementById('role').value.trim();
      const task = document.getElementById('task').value.trim();
      const tone = document.getElementById('tone').value;
      const context = document.getElementById('context').value.trim();
      const format = document.getElementById('format').value.trim();

      let prompt = '';

      switch (currentTemplate) {
        case 'basic':
          prompt = `Você é ${role}. Sua tarefa é: ${task}.`;
          if (tone) prompt += ` Responda em tom ${tone}.`;
          break;

        case 'detailed':
          prompt = `# Papel\nVocê é ${role}.\n\n# Tarefa\n${task}\n\n`;
          if (tone) prompt += `# Tom\nUse um tom ${tone}.\n\n`;
          if (context) prompt += `# Contexto\n${context}\n\n`;
          if (format) prompt += `# Formato\n${format}\n\n`;
          prompt += `Execute a tarefa seguindo as diretrizes acima.`;
          break;

        case 'creative':
          prompt = `🎭 PERSONA: ${role}\n\n🎯 MISSÃO: ${task}\n\n`;
          if (tone) prompt += `🎨 ESTILO: ${tone}\n\n`;
          if (context) prompt += `📋 CONTEXTO: ${context}\n\n`;
          if (format) prompt += `📐 FORMATO: ${format}\n\n`;
          prompt += `Agora, mergulhe no papel e execute com excelência!`;
          break;

        case 'professional':
          prompt = `FUNÇÃO: ${role}\n\nOBJETIVO: ${task}\n\n`;
          if (tone) prompt += `COMUNICAÇÃO: ${tone}\n\n`;
          if (context) prompt += `CONTEXTO: ${context}\n\n`;
          if (format) prompt += `ENTREGA: ${format}\n\n`;
          prompt += `INSTRUÇÃO: Execute a função conforme especificado, mantendo alto padrão de qualidade.`;
          break;
      }

      document.getElementById('output').textContent = prompt;
    }

    async function copyToClipboard() {
      const output = document.getElementById('output').textContent;
      const copyBtn = document.getElementById('copyBtn');
      
      try {
        await navigator.clipboard.writeText(output);
        copyBtn.textContent = '✅ Copiado!';
        copyBtn.classList.add('copy-success');
        
        setTimeout(() => {
          copyBtn.textContent = '📋 Copiar';
          copyBtn.classList.remove('copy-success');
        }, 2000);
      } catch (err) {
        console.error('Erro ao copiar:', err);
        copyBtn.textContent = '❌ Erro';
        setTimeout(() => {
          copyBtn.textContent = '📋 Copiar';
        }, 2000);
      }
    }

    // Adicionar listeners para validação em tempo real
    document.getElementById('role').addEventListener('input', () => {
      if (document.getElementById('role').value.trim()) {
        document.getElementById('roleError').style.display = 'none';
      }
    });

    document.getElementById('task').addEventListener('input', () => {
      if (document.getElementById('task').value.trim()) {
        document.getElementById('taskError').style.display = 'none';
      }
    });
  