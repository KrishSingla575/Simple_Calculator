(() => {
  const expression = document.querySelector('#expression');
  const result = document.querySelector('#result');
  const error = document.querySelector('#error');
  let current = '';
  let justCalculated = false;

  const pretty = (value) => value.replaceAll('*', '×').replaceAll('/', '÷').replaceAll('-', '−');
  const render = () => {
    expression.textContent = current ? pretty(current) : '0';
    error.textContent = '';
  };

  // Parse the supported arithmetic tokens directly; input is never executed as JavaScript.
  function parseExpression(source) {
    const tokens = source.replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-').match(/\d*\.?\d+|[+\-*/()%]/g);
    if (!tokens || tokens.join('') !== source.replaceAll(' ', '').replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-')) throw new Error('Check the expression and try again.');
    let index = 0;
    const peek = () => tokens[index];
    const take = () => tokens[index++];
    function primary() {
      if (peek() === '+') { take(); return primary(); }
      if (peek() === '-') { take(); return -primary(); }
      if (peek() === '(') {
        take(); const value = addSub();
        if (take() !== ')') throw new Error('Add a closing parenthesis.');
        return value;
      }
      const token = take();
      if (token === undefined || !/^\d*\.?\d+$/.test(token)) throw new Error('Check the expression and try again.');
      return Number(token);
    }
    function percent() {
      let value = primary();
      while (peek() === '%') { take(); value /= 100; }
      return value;
    }
    function multiply() {
      let value = percent();
      while (peek() === '*' || peek() === '/') {
        const op = take(), right = percent();
        if (op === '/' && right === 0) throw new Error('You can’t divide by zero.');
        value = op === '*' ? value * right : value / right;
      }
      return value;
    }
    function addSub() {
      let value = multiply();
      while (peek() === '+' || peek() === '-') {
        const op = take(), right = multiply();
        value = op === '+' ? value + right : value - right;
      }
      return value;
    }
    const answer = addSub();
    if (index !== tokens.length || !Number.isFinite(answer)) throw new Error('Check the expression and try again.');
    return Number.parseFloat(answer.toPrecision(12));
  }

  function calculate() {
    if (!current) return;
    try {
      const answer = parseExpression(current);
      result.textContent = Number(answer).toLocaleString('en-US', { maximumFractionDigits: 10 });
      current = String(answer);
      justCalculated = true;
      render();
      result.textContent = Number(answer).toLocaleString('en-US', { maximumFractionDigits: 10 });
    } catch (err) {
      error.textContent = err.message;
      result.textContent = '—';
    }
  }

  function add(value) {
    if (justCalculated && /[0-9.(]/.test(value)) current = '';
    justCalculated = false;
    if (value === '.') {
      const tail = current.split(/[+\-*/()%]/).at(-1);
      if (tail.includes('.')) return;
      if (!tail) value = '0.';
    }
    if (/[+\-*/]/.test(value) && /[+\-*/]$/.test(current)) current = current.slice(0, -1);
    current += value;
    result.textContent = '\u00a0';
    render();
  }

  document.querySelector('.keypad').addEventListener('click', (event) => {
    const key = event.target.closest('button');
    if (!key) return;
    if (key.dataset.action === 'clear') { current = ''; result.textContent = '\u00a0'; justCalculated = false; render(); }
    else if (key.dataset.action === 'delete') { current = current.slice(0, -1); result.textContent = '\u00a0'; justCalculated = false; render(); }
    else if (key.dataset.action === 'equals') calculate();
    else if (key.dataset.action === 'sign') {
      try { if (current) current = String(-parseExpression(current)); } catch { current = current.startsWith('-') ? current.slice(1) : `-${current}`; }
      justCalculated = false; render();
    } else add(key.dataset.value);
  });

  document.addEventListener('keydown', (event) => {
    if (/^[0-9.]$/.test(event.key)) add(event.key);
    else if (['+', '-', '*', '/', '%', '(', ')'].includes(event.key)) add(event.key);
    else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); calculate(); }
    else if (event.key === 'Backspace') { current = current.slice(0, -1); justCalculated = false; render(); }
    else if (event.key === 'Escape' || event.key === 'Delete') { current = ''; result.textContent = '\u00a0'; render(); }
  });
})();
