import { useReducer, useState } from 'react';

interface IState {
  department: string;
  error: string | null;
}

type IAction = {
  type: 'CHANGE_DEPARTMENT' | 'RESET';
  payload?: string;
};

const initialState: IState = {
  department: '소프트웨어 개발자',
  error: null,
};

function reducer(state: IState, action: IAction): IState {
  switch (action.type) {
    case 'CHANGE_DEPARTMENT':
      if (action.payload !== '카드 메이커') {
        return {
          ...state,
          error: '카드 메이커만 입력 가능합니다',
        };
      }

      return {
        ...state,
        department: action.payload,
        error: null,
      };

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

function UseReducerCompany() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [inputDept, setInputDept] = useState('');

  return (
    <main className="container">
      <section className="panel">
        <h3>현재 직무: {state.department}</h3>
        {state.error && <p className="text-red-500">{state.error}</p>}

        <input
          value={inputDept}
          onChange={(event) => setInputDept(event.target.value)}
          placeholder="변경하시고 싶은 직무를 입력해주세요"
        />

        <div className="button-group">
          <button
            type="button"
            onClick={() =>
              dispatch({ type: 'CHANGE_DEPARTMENT', payload: inputDept })
            }
          >
            직무 변경하기
          </button>
          <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
            초기화
          </button>
        </div>
      </section>
    </main>
  );
}

export default UseReducerCompany;
