import Input from './components/Input';
import Button from './components/Button';

import { Container, Content, Row } from './styles';
import { useState } from 'react';

const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firstNumber, setFirstNumber] = useState('0');
  const [operation, setOperation] = useState(null);
  const [expression, setExpression] = useState(''); // NOVO: exibe a expressão

  // Limpa tudo
  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirstNumber('0');
    setOperation(null);
    setExpression('');
  };

  // Adiciona número ou ponto
  const handleAddNumber = (number) => {
    setCurrentNumber((prev) => `${prev === '0' ? '' : prev}${number}`);
    setExpression((prev) => prev + number);
  };

  // Apaga o último caractere
  const handleBackspace = () => {
    setCurrentNumber((prev) =>
      prev.length > 1 ? prev.slice(0, -1) : '0'
    );
    setExpression((prev) =>
      prev.length > 1 ? prev.slice(0, -1) : ''
    );
  };

  // Calcula resultado de uma operação
  const calculate = (num1, num2, op) => {
    let result = 0;
    switch (op) {
      case '+':
        result = parseFloat(num1) + parseFloat(num2);
        break;
      case '-':
        result = parseFloat(num1) - parseFloat(num2);
        break;
      case '*':
        result = parseFloat(num1) * parseFloat(num2);
        break;
      case '/':
        result = parseFloat(num1) / parseFloat(num2);
        break;
      case '%':
        result = parseFloat(num1) % parseFloat(num2);
        break;
      default:
        result = parseFloat(num2);
    }
    return result.toString();
  };

  // Define uma nova operação
  const handleSetOperation = (op) => {
    if (operation !== null && currentNumber !== '0') {
      const result = calculate(firstNumber, currentNumber, operation);
      setFirstNumber(result);
      setCurrentNumber('0');
      setOperation(op);
      setExpression(result + ' ' + op + ' '); // mostra a expressão acumulada
    } else {
      setFirstNumber(currentNumber);
      setCurrentNumber('0');
      setOperation(op);
      setExpression(currentNumber + ' ' + op + ' ');
    }
  };

  // Quando o usuário pressiona "="
  const handleEquals = () => {
    if (operation !== null && currentNumber !== '0') {
      const result = calculate(firstNumber, currentNumber, operation);
      setCurrentNumber(result);
      setFirstNumber('0');
      setOperation(null);
      setExpression(result); // substitui a expressão pelo resultado final
    }
  };

  return (
    <Container>
      <Content>
        <Input value={expression || currentNumber} /> {/* agora mostra expressão */}

        <Row>
          <Button label="%" onClick={() => handleSetOperation('%')} />
          <Button label="C" onClick={handleOnClear} />
          <Button label="<" onClick={handleBackspace} />
          <Button label="/" onClick={() => handleSetOperation('/')} />
        </Row>

        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')} />
          <Button label="8" onClick={() => handleAddNumber('8')} />
          <Button label="9" onClick={() => handleAddNumber('9')} />
          <Button label="*" onClick={() => handleSetOperation('*')} />
        </Row>

        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')} />
          <Button label="5" onClick={() => handleAddNumber('5')} />
          <Button label="6" onClick={() => handleAddNumber('6')} />
          <Button label="-" onClick={() => handleSetOperation('-')} />
        </Row>

        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')} />
          <Button label="2" onClick={() => handleAddNumber('2')} />
          <Button label="3" onClick={() => handleAddNumber('3')} />
          <Button label="+" onClick={() => handleSetOperation('+')} />
        </Row>

        <Row>
          <Button label="0" onClick={() => handleAddNumber('0')} />
          <Button label="." onClick={() => handleAddNumber('.')} />
          <Button label="=" onClick={handleEquals} />
        </Row>
      </Content>
    </Container>
  );
};

export default App;
