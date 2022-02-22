import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";
import { cloneDeep } from "lodash";

import ColorPicker from "@/components/general/ColorPicker.vue";
import general from "@/store/general/general.store";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Color Picker Page", () => {
  let wrapper;
  let store;
  let state;

  beforeEach(() => {
    state = {
      colorArrays: {
        // RED
        jasper: ["#D9A3AC", "#A63737", "#730202", "#BF2011"],
        ruby: ["#7C3F3C", "#C23339", "#640F0A", "#A01A14", "#43080A"],

        // ORANGE
        amber: ["#F2B705", "#D98E04", "#D97904", "#BF4904", "#A62103"],
        carnelian: ["#F2E2CE", "#F2BF91", "#F2845C", "#A67E76", "#BF4C41"],
        dissonantDiamond: [
          "#EAEB9B",
          "#687F85",
          "#A43D39",
          "#E8AF6B",
          "#DA4271",
        ],

        // YELLOW
        agate: ["#7698A6", "#F2BE5C", "#F29C50", "#F2D5C4", "#734B43"],
        citrineAmethyst: ["#9144A6", "#F2D377", "#BFA834", "#736002"],

        // GREEN
        emerald: ["#05F240", "#04BF45", "#038C33", "#025928", "#014029"],
        opal: ["#F2C4B3", "#F2EDA0", "#05F29B", "#82D9C9", "#05F2C7"],

        // BLUE
        blueTopaz: ["#9BF2EA", "#80E7F2", "#77C7D9", "#2D6673"],
        lapisLazuli: ["#F0CE35", "#8382FF", "#3535F0", "#1414A3"],
        sapphire: ["#05C7F2", "#0468BF", "#0455BF", "#023059", "#011126"],

        // PURPLE
        moonstone: ["#F2F2F2", "#F2CCB6", "#A39FBF", "#6F618C", "#8C6983"],
        amethyst: ["#D4B4D9", "#B988BF", "#7D458C", "#532259"],
        alexandrite: ["#67DAC9", "#DD53A3", "#812170", "#C2B6FD", "#35758C"],

        // PINK
        roseQuartz: ["#F2F2F2", "#F2BDBD", "#F2B3BF", "#F28D8D", "#F2808A"],
        tourmaline: ["#73672F", "#F2F2F2", "#BF959D", "#BF3F6E", "#A63856"],

        // BROWN
        crystallizedLavaRock: [
          "#65498C",
          "#BFB965",
          "#260101",
          "#404040",
          "#0D0D0D",
        ],
        tigersEye: [
          "#734B02",
          "#040002",
          "#F2C46D",
          "#3D1309",
          "#D9A05B",
          "#A67458",
          "#D9D9D9",
          "#8C5C4A",
        ],
        bronzite: ["#BF7E45", "#A66B49", "#8C5E4D", "#592C22"],

        // WHITE
        cacholong: ["#BFBC8E", "#BFBFBF", "#A69F94", "#F2F2F2", "#595959"],
        cabochon: ["#BECAC0", "#5C6568", "#E8E6DA", "#798C89", "#384043"],

        // BLACK
        onyx: ["#364959", "#171F26", "#070B0D"], // ["#8C8C8C", "#595959", "#3B3B40", "#0D0D0D"],
        obsidian: ["#3E1F6C", "#201736", "#100B16", "#020103"],
      },
      currentColor: "",
    };

    // Get real store methods, but mock the state
    let general_store = cloneDeep(general);
    general_store.state = state;

    store = new Vuex.Store({
      modules: {
        general: general_store,
      },
    });

    wrapper = shallowMount(ColorPicker, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      store,
      stubs: [],
    });
  });

  it("Snapshot - Color Picker - Default Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: undefined,
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("emerald");
    expect(wrapper.find("#emerald-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Jasper Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "jasper",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("jasper");
    expect(wrapper.find("#jasper-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Ruby Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "ruby",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("ruby");
    expect(wrapper.find("#ruby-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Amber Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "amber",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("amber");
    expect(wrapper.find("#amber-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Carnelian Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "carnelian",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("carnelian");
    expect(wrapper.find("#carnelian-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Dissonant Diamond Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "dissonantDiamond",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("dissonantDiamond");
    expect(wrapper.find("#dissonant-diamond-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Agate Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "agate",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("agate");
    expect(wrapper.find("#agate-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Citrine Amethyst Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "citrineAmethyst",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("citrineAmethyst");
    expect(wrapper.find("#citrine-amethyst-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Emerald Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "emerald",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("emerald");
    expect(wrapper.find("#emerald-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Opal Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "opal",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("opal");
    expect(wrapper.find("#opal-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Blue Topaz Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "blueTopaz",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("blueTopaz");
    expect(wrapper.find("#blue-topaz-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Lapis Lazuli Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "lapisLazuli",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("lapisLazuli");
    expect(wrapper.find("#lapis-lazuli-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Sapphire Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "sapphire",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("sapphire");
    expect(wrapper.find("#sapphire-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Moonstone Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "moonstone",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("moonstone");
    expect(wrapper.find("#moonstone-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Amethyst Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "amethyst",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("amethyst");
    expect(wrapper.find("#amethyst-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Alexandrite Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "alexandrite",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("alexandrite");
    expect(wrapper.find("#alexandrite-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Rose Quartz Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "roseQuartz",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("roseQuartz");
    expect(wrapper.find("#rose-quartz-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Tourmaline Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "tourmaline",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("tourmaline");
    expect(wrapper.find("#tourmaline-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Crystallized Lava Rock Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "crystallizedLavaRock",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("crystallizedLavaRock");
    expect(wrapper.find("#crystallized-lava-rock-selected").exists()).toBe(
      true
    );
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Tiger's Eye Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "tigersEye",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("tigersEye");
    expect(wrapper.find("#tigers-eye-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Bronzite Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "bronzite",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("bronzite");
    expect(wrapper.find("#bronzite-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Cacholong Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "cacholong",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("cacholong");
    expect(wrapper.find("#cacholong-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Cabochon Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "cabochon",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("cabochon");
    expect(wrapper.find("#cabochon-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Onyx Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "onyx",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("onyx");
    expect(wrapper.find("#onyx-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Snapshot - Color Picker - Obsidian Selection", async () => {
    general.mutations.setBackgroundColor(state, {
      color: "obsidian",
      testing: true,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
    expect(state.currentColor).toBe("obsidian");
    expect(wrapper.find("#obsidian-selected").exists()).toBe(true);
    expect(wrapper.findAll(".selected").length).toBe(1);
  });

  it("Click & Keydown - Color Picker - Jasper Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#jasper").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("jasper");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#jasper").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("jasper");
  });

  it("Click & Keydown - Color Picker - Ruby Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#ruby").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("ruby");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#ruby").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("ruby");
  });

  it("Click & Keydown - Color Picker - Amber Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#amber").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("amber");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#amber").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("amber");
  });

  it("Click & Keydown - Color Picker - Carnelian Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#carnelian").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("carnelian");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#carnelian").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("carnelian");
  });

  it("Click & Keydown - Color Picker - Dissonant Diamond Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#dissonant-diamond").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("dissonantDiamond");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper
      .find("#dissonant-diamond")
      .trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("dissonantDiamond");
  });

  it("Click & Keydown - Color Picker - Agate Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#agate").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("agate");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#agate").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("agate");
  });

  it("Click & Keydown - Color Picker - Citrine Amethyst Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#citrine-amethyst").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("citrineAmethyst");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper
      .find("#citrine-amethyst")
      .trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("citrineAmethyst");
  });

  it("Click & Keydown - Color Picker - Emerald Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#emerald").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("emerald");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#emerald").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("emerald");
  });

  it("Click & Keydown - Color Picker - Opal Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#opal").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("opal");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#opal").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("opal");
  });

  it("Click & Keydown - Color Picker - Blue Topaz Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#blue-topaz").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("blueTopaz");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#blue-topaz").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("blueTopaz");
  });

  it("Click & Keydown - Color Picker - Lapis Lazuli Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#lapis-lazuli").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("lapisLazuli");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#lapis-lazuli").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("lapisLazuli");
  });

  it("Click & Keydown - Color Picker - Sapphire Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#sapphire").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("sapphire");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#sapphire").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("sapphire");
  });

  it("Click & Keydown - Color Picker - Moonstone Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#moonstone").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("moonstone");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#moonstone").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("moonstone");
  });

  it("Click & Keydown - Color Picker - Amethyst Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#amethyst").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("amethyst");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#amethyst").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("amethyst");
  });

  it("Click & Keydown - Color Picker - Alexandrite Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#alexandrite").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("alexandrite");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#alexandrite").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("alexandrite");
  });

  it("Click & Keydown - Color Picker - Rose Quartz Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#rose-quartz").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("roseQuartz");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#rose-quartz").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("roseQuartz");
  });

  it("Click & Keydown - Color Picker - Tourmaline Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#tourmaline").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("tourmaline");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#tourmaline").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("tourmaline");
  });

  it("Click & Keydown - Color Picker - Crystallized Lava Rock Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#crystallized-lava-rock").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("crystallizedLavaRock");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper
      .find("#crystallized-lava-rock")
      .trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("crystallizedLavaRock");
  });

  it("Click & Keydown - Color Picker - Tiger's Eye Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#tigers-eye").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("tigersEye");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#tigers-eye").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("tigersEye");
  });

  it("Click & Keydown - Color Picker - Bronzite Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#bronzite").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("bronzite");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#bronzite").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("bronzite");
  });

  it("Click & Keydown - Color Picker - Cacholong Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#cacholong").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("cacholong");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#cacholong").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("cacholong");
  });

  it("Click & Keydown - Color Picker - Cabochon Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#cabochon").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("cabochon");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#cabochon").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("cabochon");
  });

  it("Click & Keydown - Color Picker - Onyx Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#onyx").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("onyx");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#onyx").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("onyx");
  });

  it("Click & Keydown - Color Picker - Obsidian Selection", async () => {
    expect(state.currentColor).toBe("");
    wrapper.find("#obsidian").trigger("click", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("obsidian");

    state.currentColor = "";
    expect(state.currentColor).toBe("");
    wrapper.find("#obsidian").trigger("keydown.enter", { testing: true });
    await wrapper.vm.$nextTick();
    expect(state.currentColor).toBe("obsidian");
  });
});
