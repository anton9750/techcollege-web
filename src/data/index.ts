import type { TechCollegeData } from '../types';
import { coursesA } from './coursesA';
import { coursesB } from './coursesB';
import { coursesC } from './coursesC';
import { coursesD } from './coursesD';
import {
  achievements,
  challenges,
  functions,
  kb,
  levelTitles,
  missionsPool,
  paths,
  projects,
} from './extras';

export const DATA: TechCollegeData = {
  courses: [...coursesA, ...coursesB, ...coursesC, ...coursesD],
  challenges,
  functions,
  kb,
  projects,
  achievements,
  paths,
  missionsPool,
  levelTitles,
};

export const courses = DATA.courses;
export const challengesList = DATA.challenges;
export const functionLibrary = DATA.functions;
export const knowledgeBase = DATA.kb;
export const projectList = DATA.projects;
export const achievementList = DATA.achievements;
export const learningPaths = DATA.paths;
export const missionPool = DATA.missionsPool;
export const levelTitlesList = DATA.levelTitles;
