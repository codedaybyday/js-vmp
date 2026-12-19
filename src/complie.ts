import { parseAsync } from '@babel/core';

const bytecodes = []; // 字节码，只能是数字
const CONST_POOLS = []; // 常量池
const SEMANTIC_OPS = [
  'LOAD_CONST',
  'LOAD_VAR',
  'STORE_VAR',
  'POP',
  'ADD',
  'SUB',
  'MUL',
  'DIV',
  'GT',
  'LT',
  'EQ',
  'JMP',
  'JIF_FALSE',
  'PRINT',
  'HALT',
];
const opcode = { // 操作码
  LOAD_CONST: 0,
  LOAD_VAR: 1,
  STORE_VAR: 2,
  POP: 3,
  ADD: 4,
  SUB: 5,
  MUL: 6,
  DIV: 7,
  GT: 8,
  LT: 9,
  EQ: 10,
  JMP: 11,
  JIF_FALSE: 12,
  PRINT: 13,
  HALT: 14,
  FunctionDeclaration: 15
};
/**
 *
 * @param code 代码
 * @returns
 *  {
 *    run: (fn, param)=> { return ....}
 *  }
 *
 *  import x from 'a.js';
 *  x.run('test', 1, 2, 3);
 */
async function compile(code: string) {
  const ast = await parseAsync(code, {
    ast: true,
    sourceType: 'script'
  });

  // 1, 遍历ast，开始组装字节码
  // 2. 函数解析
  // 3. 表达式解析
  console.log(JSON.stringify(ast, null, 2));

  const output = {
    run: (name: string, param: any) => {
      // const fnId = xxx;
      // fnTable[fnId](...param).;
    }
  };
}
/**
 * CONST_POOLS = ['add', 'a', 'b', 1, 2];
 * FUNCTIONS = [
 *  [
 *
 *  ]
 * ]
 * bytecodes = [2, 0, 3, ]
 * 2 0 声明 add函数
 * 3   调用函数
 */
let code = `
  function add(a, b) {
    return a+b;
  }

  add(1, 2);
`;

const result = await compile(code)

export default () => { };
