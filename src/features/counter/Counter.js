import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
  fetchCount,
} from './counterSlice';
import './Counter.css';

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const status = useSelector((state) => state.counter.status);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(5);

  return (
    <div className="counter-container">
      <h1>Redux Counter App 🚀</h1>
      <div className="counter-display">{count}</div>

      <div className="button-group">
        <button onClick={() => dispatch(increment())}>+1</button>
        <button onClick={() => dispatch(decrement())}>-1</button>
      </div>

      <div className="input-group">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <button onClick={() => dispatch(incrementByAmount(amount))}>
          Add Amount
        </button>
        <button onClick={() => dispatch(fetchCount(amount))}>
          Async Add
        </button>
      </div>

      <div className={`status ${status}`}>Status: {status}</div>
    </div>
  );
};

export default Counter;
