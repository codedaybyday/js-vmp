import { parseAsync } from '@babel/core';

async function compile(code: string) {
  const ast = await parseAsync(code, {
    ast: true,
    sourceType: 'script'
  });

  console.log(JSON.stringify(ast, null, 2));
}

let code = `
  function add(a, b) {
    return a+b;
  }

  add(1, 2);
`;

const result = await compile(code)

export default () => { };
