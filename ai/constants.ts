
import { Server, User } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  username: '设计系学生_24',
  avatar: 'https://picsum.photos/200/200?random=1',
  status: 'online',
};

export const MOCK_USERS: User[] = [
  { id: 'u2', username: '史密斯教授', avatar: 'https://picsum.photos/200/200?random=2', status: 'dnd', role: '教师' },
  { id: 'u3', username: '陈助教', avatar: 'https://picsum.photos/200/200?random=3', status: 'online', role: '助教' },
  { id: 'u4', username: '码农Bob', avatar: 'https://picsum.photos/200/200?random=4', status: 'idle' },
  { id: 'u5', username: 'Eve_艺术', avatar: 'https://picsum.photos/200/200?random=5', status: 'offline' },
  { id: 'ai', username: 'UniHelper AI', avatar: 'https://picsum.photos/200/200?random=99', status: 'online', role: '机器人' },
];

export const MOCK_SERVERS: Server[] = [
  {
    id: 's1',
    name: '计算机学院',
    icon: 'https://picsum.photos/100/100?random=10',
    categories: [
      {
        id: 'c1',
        name: '信息公告',
        channels: [
          { id: 'ch1', name: '公告通知', type: 'text' },
          { id: 'ch2', name: '课程大纲', type: 'text' },
        ],
      },
      {
        id: 'c2',
        name: '学习小组',
        channels: [
          { id: 'ch3', name: '算法交流', type: 'text' },
          { id: 'ch4', name: 'Web开发', type: 'text' },
          { id: 'ch_ai', name: 'AI辅导助手', type: 'ai' }, 
        ],
      },
      {
        id: 'c3',
        name: '语音频道',
        channels: [
          { id: 'vc1', name: '休息大厅', type: 'voice' },
          { id: 'vc2', name: '自习室 A', type: 'voice' },
        ],
      },
    ],
  },
  {
    id: 's2',
    name: '摄影社团',
    icon: 'https://picsum.photos/100/100?random=11',
    categories: [
      {
        id: 'c4',
        name: '综合讨论',
        channels: [
          { id: 'ch5', name: '日常吹水', type: 'text' },
          { id: 'ch6', name: '作品分享', type: 'text' },
        ],
      },
      {
        id: 'c5',
        name: '活动中心',
        channels: [
          { id: 'vc3', name: '研讨会语音', type: 'voice' },
        ],
      },
    ],
  },
  {
    id: 's3',
    name: '校园电竞',
    icon: 'https://picsum.photos/100/100?random=12',
    categories: [
      {
        id: 'c6',
        name: '大厅',
        channels: [
          { id: 'ch7', name: '组队找人', type: 'text' },
          { id: 'vc4', name: '排位等待', type: 'voice' },
        ],
      },
    ],
  },
];