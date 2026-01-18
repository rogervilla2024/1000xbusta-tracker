import React from 'react';
import { createGamePages } from '../../../../shared-core/pages/createGamePages';

const { TelegramBot } = createGamePages('1000xbusta');

export function TelegramBotPage() {
  return <TelegramBot />;
}

export default TelegramBotPage;
