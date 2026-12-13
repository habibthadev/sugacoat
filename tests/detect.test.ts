import { describe, expect, it } from 'vitest'
import { detectLanguage } from '../src/core/highlight/detect'

const cases: [string, string][] = [
  ['typescript', 'interface User { name: string }\nconst user: User = { name: "Ada" }'],
  ['javascript', 'const add = (a, b) => a + b\nconsole.log(add(1, 2))'],
  ['python', 'def greet(name):\n    print(name)\n    return name.upper()'],
  ['rust', 'fn main() {\n    let mut total = 0;\n    println!("{}", total);\n}'],
  ['go', 'package main\n\nimport "fmt"\n\nfunc main() {\n\tx := 1\n\tfmt.Println(x)\n}'],
  ['swift', 'import SwiftUI\n\nstruct ContentView: View {\n    var body: some View { Text("Hi") }\n}'],
  ['kotlin', 'fun greet(name: String): String {\n    val message = "Hello $name"\n    return message\n}'],
  ['java', 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("hi");\n    }\n}'],
  ['c', '#include <stdio.h>\n\nint main(void) {\n    printf("hi");\n    return 0;\n}'],
  ['cpp', '#include <iostream>\n\nint main() {\n    std::cout << "hi";\n    return 0;\n}'],
  ['csharp', 'using System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("hi");\n    }\n}'],
  ['php', '<?php\n$name = "Ada";\necho $name;\n'],
  ['ruby', 'def greet(name)\n  puts "Hello #{name}"\nend\n\ngreet("Ada")'],
  ['sql', 'SELECT id, name FROM users\nWHERE active = true\nORDER BY name;'],
  ['shell', '#!/bin/bash\nset -e\nmkdir -p dist\necho "done"'],
  ['html', '<!doctype html>\n<html><body><main><p>Hello</p></main></body></html>'],
  ['css', '.card {\n  display: flex;\n  color: #111;\n}\n\n@media (min-width: 600px) {\n  .card { padding: 16px; }\n}'],
  ['json', '{\n  "name": "sugacoat",\n  "private": true,\n  "version": "0.1.0"\n}'],
  ['yaml', 'name: build\non:\n  push:\n    branches:\n      - main\njobs:\n  test:\n    runs-on: ubuntu-latest'],
  ['markdown', '# Title\n\nSome text with a [link](https://example.com).\n\n- one\n- two'],
  ['dockerfile', 'FROM node:20-alpine\nWORKDIR /app\nCOPY package.json ./\nRUN pnpm install\nCMD ["node", "index.js"]'],
  ['diff', '@@ -1,3 +1,4 @@\n const a = 1\n-const b = 2\n+const b = 3\n const c = 4'],
  ['plaintext', 'just some plain notes\nnothing structured here'],
]

describe('detectLanguage', () => {
  it.each(cases)('detects %s', (expected, code) => {
    expect(detectLanguage(code)).toBe(expected)
  })
})
