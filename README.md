# OpenClaw BigModel (智谱AI) Auth Plugin

OpenClaw provider plugin for 智谱AI (BigModel) with API key authentication.

## Features

- **API Key Authentication**: Secure API key authentication for BigModel
- **Multiple Models**: Support for all BigModel models (GLM-4.7, GLM-4.7 Flash, GLM-4.6, etc.)
- **Environment Variable Support**: Automatically detects `BIGMODEL_API_KEY` environment variable
- **Auto Configuration**: Automatically configures provider and model definitions

## Supported Models

- `glm-4.7` - GLM-4.7 (Default)
- `glm-4.7-flash` - GLM-4.7 Flash
- `glm-4.7-flashx` - GLM-4.7 FlashX
- `glm-4.6` - GLM-4.6
- `glm-4.5-air` - GLM-4.5 Air
- `glm-4.5-airx` - GLM-4.5 AirX
- `glm-4.5-flash` - GLM-4.5 Flash
- `glm-4-flash-250414` - GLM-4 Flash 250414
- `glm-4-flashx-250414` - GLM-4 FlashX 250414

## Installation

### Option 1: Install from npm

```bash
openclaw plugins install @cleanbing/openclaw-bigmodel-auth
```

### Option 2: Install from source

```bash
openclaw plugins install ./openclaw-bigmodel-auth
```

### Option 3: Install with link (for development)

```bash
openclaw plugins install -l ./openclaw-bigmodel-auth
```

## Usage

### Get API Key

1. Visit [BigModel API Keys](https://open.bigmodel.cn/usercenter/apikeys)
2. Sign in or create an account
3. Create a new API key

### Setup via CLI

```bash
# Enable the plugin
openclaw plugins enable bigmodel-auth

# Configure via onboarding wizard
openclaw onboard
# Select "智谱AI (BigModel) API Key"
```

### Setup via Environment Variable

```bash
# Set environment variable
export BIGMODEL_API_KEY="your-api-key-here"

# Use with OpenClaw
openclaw agents add --model bigmodel/glm-4.7
```

### Manual Configuration

Add to your `openclaw.json`:

```json
{
  "plugins": {
    "load": {
      "paths": ["./openclaw-bigmodel-auth"]
    }
  },
  "models": {
    "providers": {
      "bigmodel": {
        "baseUrl": "https://open.bigmodel.cn/api/paas/v4",
        "apiKey": "your-api-key-here",
        "api": "openai-completions",
        "models": [
          {
            "id": "glm-4.7",
            "name": "GLM-4.7",
            "reasoning": false,
            "input": ["text"],
            "cost": { "input": 0, "output": 0, "cacheRead": 0, "cacheWrite": 0 },
            "contextWindow": 128000,
            "maxTokens": 8192
          }
        ]
      }
    },
    "agents": {
      "defaults": {
        "model": {
          "primary": "bigmodel/glm-4.7"
        }
      }
    }
  }
}
```

## Example

```bash
# Use the default model (glm-4.7)
openclaw agent --message "你好，请介绍一下智谱AI"

# Use a specific model
openclaw agent --message "分析这段代码" --model bigmodel/glm-4.7-flash

# Send via channel
openclaw message send --to +1234567890 --message "Ask BigModel: What is the weather?"
```

## API Endpoint

- **Base URL**: `https://open.bigmodel.cn/api/paas/v4`
- **API Format**: OpenAI-compatible (OpenAI Completions)

## Requirements

- OpenClaw >= 2026.1.0
- Node.js >= 22
- BigModel API Key

## Documentation

- [OpenClaw Plugins](https://docs.openclaw.ai/plugin)
- [Plugin Manifest](https://docs.openclaw.ai/plugins/manifest)
- [OpenClaw Providers](https://docs.openclaw.ai/providers/index)

## License

MIT

## Author

**cleanbing** - [GitHub](https://github.com/cleanbing)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions:
- Open an issue on GitHub
- Join the [OpenClaw Discord](https://discord.gg/clawd)
- Check the [OpenClaw Documentation](https://docs.openclaw.ai)

## Related

- [OpenClaw](https://github.com/openclaw/openclaw)
- [智谱AI Official Website](https://open.bigmodel.cn)