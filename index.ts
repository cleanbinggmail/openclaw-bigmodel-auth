import { emptyPluginConfigSchema } from "openclaw/plugin-sdk";

const PROVIDER_ID = "bigmodel";
const PROVIDER_LABEL = "智谱AI (BigModel)";
const DEFAULT_MODEL = `${PROVIDER_ID}/glm-4.7`;
const BASE_URL = "https://open.bigmodel.cn/api/paas/v4";

const BIGMODEL_MODEL_CATALOG = [
  {
    id: "glm-4.7",
    name: "GLM-4.7",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4.7-flash",
    name: "GLM-4.7 Flash",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4.7-flashx",
    name: "GLM-4.7 FlashX",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4.6",
    name: "GLM-4.6",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4.5-air",
    name: "GLM-4.5 Air",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4.5-airx",
    name: "GLM-4.5 AirX",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4.5-flash",
    name: "GLM-4.5 Flash",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4-flash-250414",
    name: "GLM-4 Flash 250414",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
  {
    id: "glm-4-flashx-250414",
    name: "GLM-4 FlashX 250414",
    reasoning: false,
    input: ["text"],
    contextWindow: 128000,
    maxTokens: 8192,
  },
] as const;

function buildModelDefinition(params: {
  id: string;
  name: string;
  reasoning: boolean;
  input: Array<"text" | "image">;
  cost: { input: number; output: number; cacheRead: number; cacheWrite: number };
  contextWindow: number;
  maxTokens: number;
}) {
  return {
    id: params.id,
    name: params.name,
    reasoning: params.reasoning,
    input: params.input,
    cost: params.cost,
    contextWindow: params.contextWindow,
    maxTokens: params.maxTokens,
  };
}

const bigmodelPlugin = {
  id: "bigmodel-auth",
  name: "智谱AI (BigModel) Auth",
  description: "API key authentication for 智谱AI (BigModel) models",
  configSchema: emptyPluginConfigSchema(),
  register(api) {
    api.registerProvider({
      id: PROVIDER_ID,
      label: PROVIDER_LABEL,
      docsPath: "/providers/models",
      aliases: ["bigmodel", "智谱AI"],
      envVars: ["BIGMODEL_API_KEY"],
      auth: [
        {
          id: "api-key",
          label: "智谱AI API Key",
          hint: "Enter your 智谱AI API key",
          kind: "api_key",
          run: async (ctx) => {
            const progress = ctx.prompter.progress("Setting up 智谱AI…");
            try {
              // Check for existing env var
              const envKey = process.env.BIGMODEL_API_KEY?.trim();
              let apiKey: string;

              if (envKey) {
                const useExisting = await ctx.prompter.confirm({
                  message: `Use existing BIGMODEL_API_KEY (${envKey.slice(0, 8)}...)?`,
                  initialValue: true,
                });
                if (useExisting) {
                  apiKey = envKey;
                } else {
                  apiKey = await ctx.prompter.text({
                    message: "Enter 智谱AI (BigModel) API key",
                    validate: (value) => (value?.trim() ? undefined : "Required"),
                  });
                }
              } else {
                apiKey = await ctx.prompter.text({
                  message: "Enter 智谱AI (BigModel) API key",
                  validate: (value) => (value?.trim() ? undefined : "Required"),
                });
              }

              progress.stop("智谱AI configured");

              const profileId = `${PROVIDER_ID}:default`;
              const normalizedApiKey = apiKey.trim();

              return {
                profiles: [
                  {
                    profileId,
                    credential: {
                      type: "api_key",
                      provider: PROVIDER_ID,
                      key: normalizedApiKey,
                    },
                  },
                ],
                configPatch: {
                  models: {
                    providers: {
                      [PROVIDER_ID]: {
                        baseUrl: BASE_URL,
                        apiKey: normalizedApiKey,
                        api: "openai-completions",
                        models: BIGMODEL_MODEL_CATALOG.map((model) =>
                          buildModelDefinition({
                            id: model.id,
                            name: model.name,
                            reasoning: model.reasoning,
                            input: model.input,
                            cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
                            contextWindow: model.contextWindow,
                            maxTokens: model.maxTokens,
                          }),
                        ),
                      },
                    },
                  },
                  agents: {
                    defaults: {
                      models: {
                        [DEFAULT_MODEL]: { alias: "智谱AI" },
                      },
                    },
                  },
                },
                defaultModel: DEFAULT_MODEL,
                notes: [
                  "Get your API key at: https://open.bigmodel.cn/usercenter/apikeys",
                  "智谱AI (BigModel) provides GLM series models including GLM-4.7, GLM-4.7 Flash, etc.",
                  "Base URL: https://open.bigmodel.cn/api/paas/v4",
                ],
              };
            } catch (err) {
              progress.stop("智谱AI setup failed");
              await ctx.prompter.note(
                "If setup fails, verify your API key and try again.",
                "智谱AI",
              );
              throw err;
            }
          },
        },
      ],
    });
  },
};

export default bigmodelPlugin;