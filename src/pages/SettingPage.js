import {
  Page,
  Navbar,
  BlockTitle,
  List,
  ListInput,
  Range,
  useStore,
  f7,
} from "framework7-react";

function SettingPage() {
  const model = useStore("model");
  const contextLength = useStore("contextLength");
  const temperature = useStore("temperature");

  return (
    <Page>
      <Navbar title="Form Inputs" backLink="Back" />

      <BlockTitle>General</BlockTitle>
      <List strongIos dividersIos insetIos>
        {/* <ListInput label="Name" type="text" placeholder="Your name" clearButton>
          <Icon icon="demo-list-icon" slot="media" />
        </ListInput> */}

        <ListInput
          label="Model"
          type="select"
          defaultValue={model}
          placeholder="Please choose..."
          onChange={(e) => {
            f7.store.dispatch("setModel", e.target.value);
          }}
        >
          <option value="qwen/qwen3-8b:free">Qwen3:8b</option>
          <option value="deepseek/deepseek-chat-v3-0324:free">
            Deekseek V3 0324
          </option>
          <option value="deepseek/deepseek-r1-0528:free">
            Deepseek R1 0528
          </option>
          <option value="meta-llama/llama-3.3-8b-instruct:free">
            Meta Llama 3.3:8b
          </option>
        </ListInput>

        <ListInput label={`Context Length (${contextLength})`} input={false}>
          <Range
            slot="input"
            value={contextLength || 10}
            min={1}
            max={20}
            step={1}
            onRangeChanged={(value) => {
              f7.store.dispatch("setContextLength", value);
            }}
          />
        </ListInput>

        <ListInput label={`Temperature (${temperature})`} input={false}>
          <Range
            slot="input"
            value={temperature || 0.4}
            min={0}
            max={2}
            step={0.1}
            onRangeChanged={(value) => {
              f7.store.dispatch("setTemperature", Number(value.toFixed(1)));
            }}
          />
        </ListInput>
      </List>
    </Page>
  );
}

export default SettingPage;
