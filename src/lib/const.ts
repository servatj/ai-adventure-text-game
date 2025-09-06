export const UI_MESSAGES = {
  LOADING: {
    STORY: 'Loading story...',
    IMAGE: 'Loading image...',
    TEXT: 'Loading text...',
  },
  ERROR: {
    STORY: 'Error loading story...',
    IMAGE: 'Error loading image...',
    TEXT: 'Error loading text...',
  },
  SUCCESS: {
    STORY: 'Story loaded successfully...',
    IMAGE: 'Image loaded successfully...',
    TEXT: 'Text loaded successfully...',
  },
  GENERATING: {
    IMAGE: 'Generating image...',
    TEXT: 'Generating text...',
  },
  PLACEHOLDERS: {
    INPUT: 'Describe what you want to do, where you want to go, what you want to explore, etc...',
  },
}

export const GAME_CONFIG = {
  IMAGE: {
    DEFAULT_PROMPT: 'Generate an image for the scene description. The image should be in pixel art style 16:9 aspect ratio. Use 8 bit retro gaming aesthetics with limited color pallete, blocky shapes and low resolution, clear definition. The image should be in landscape orientation.',
    PROMPT_SEPARATOR: 'IMAGE_PROMPT_SEPARATOR:',
  },
}
