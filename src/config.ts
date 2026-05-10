import fs from "fs";
import os from "os";
import path from "path";

type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(userName: string) {
  const config = readConfig();

  config.currentUserName = userName;
  writeConfig(config);
}

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json");
}

export function readConfig(): Config {
  const configFilePath = getConfigFilePath();
  const configData = fs.readFileSync(configFilePath, { encoding: "utf8", flag: "r" });
  const rawConfig = JSON.parse(configData);
  return validateConfig(rawConfig);
}

function writeConfig(config: Config): void {
  const configFilePath = getConfigFilePath();

  const jsonConfig = {
    db_url: config.dbUrl,
    current_user_name: config?.currentUserName,
  };

  const configString = JSON.stringify(jsonConfig);
  fs.writeFileSync(configFilePath, configString);
}

function validateConfig(rawConfig: any): Config {
  const config: Config = {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig?.current_user_name,
  };

  return config;
}
