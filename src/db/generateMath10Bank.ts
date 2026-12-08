import type { GeneratedQuestion } from './lessons/helpers.ts';
import { lesson01Questions } from './lessons/lesson01.ts';
import { lesson02Questions } from './lessons/lesson02.ts';
import { lesson03Questions } from './lessons/lesson03.ts';
import { lesson04Questions } from './lessons/lesson04.ts';
import { lesson05Questions } from './lessons/lesson05.ts';
import { lesson06Questions } from './lessons/lesson06.ts';
import { lesson07Questions } from './lessons/lesson07.ts';
import { lesson08Questions } from './lessons/lesson08.ts';
import { lesson09Questions } from './lessons/lesson09.ts';
import { lesson10Questions } from './lessons/lesson10.ts';
import { lesson11Questions } from './lessons/lesson11.ts';
import { lesson12Questions } from './lessons/lesson12.ts';
import { lesson13Questions } from './lessons/lesson13.ts';
import { lesson14Questions } from './lessons/lesson14.ts';
import { lesson15Questions } from './lessons/lesson15.ts';
import { lesson16Questions } from './lessons/lesson16.ts';
import { lesson17Questions } from './lessons/lesson17.ts';
import { lesson18Questions } from './lessons/lesson18.ts';
import { lesson19Questions } from './lessons/lesson19.ts';

export type { GeneratedQuestion };

export function generateAllMath12Questions(): GeneratedQuestion[] {
  return [
    ...lesson01Questions(),
    ...lesson02Questions(),
    ...lesson03Questions(),
    ...lesson04Questions(),
    ...lesson05Questions(),
    ...lesson06Questions(),
    ...lesson07Questions(),
    ...lesson08Questions(),
    ...lesson09Questions(),
    ...lesson10Questions(),
    ...lesson11Questions(),
    ...lesson12Questions(),
    ...lesson13Questions(),
    ...lesson14Questions(),
    ...lesson15Questions(),
    ...lesson16Questions(),
    ...lesson17Questions(),
    ...lesson18Questions(),
    ...lesson19Questions(),
  ];
}
