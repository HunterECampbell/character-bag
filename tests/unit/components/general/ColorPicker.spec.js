import { shallowMount, createLocalVue } from "@vue/test-utils";
import Vuex from "vuex";

import ColorPicker from "@/components/general/ColorPicker.vue";

const localVue = createLocalVue();
localVue.use(Vuex);

describe("Color Picker Page", () => {
  let wrapper;
  let store;
  let state;
  let getters;
  let mutations;

  beforeEach(() => {
    state = {
      colorArrays: {
        // RED
        jasper: ["#D9A3AC", "#A63737", "#730202", "#BF2011"],
        ruby: ["#7C3F3C", "#C23339", "#640F0A", "#A01A14", "#43080A"],
        // ORANGE
        amber: ["#F2B705", "#D98E04", "#D97904", "#BF4904", "#A62103"],
        carnelian: ["#F2E2CE", "#F2BF91", "#F2845C", "#A67E76", "#BF4C41"],
        dissonantDiamond: ["#EAEB9B", "#687F85", "#A43D39", "#E8AF6B", "#DA4271"],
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
        amethyst: ["#D4B4D9", "#B988BF", "#7D458C", "#532259"],
        alexandrite: ["#67DAC9", "#DD53A3", "#812170", "#C2B6FD", "#35758C"],
        // PINK
        roseQuartz: ["#F2F2F2", "#F2BDBD", "#F2B3BF", "#F28D8D", "#F2808A"],
        tourmaline: ["#73672F", "#F2F2F2", "#BF959D", "#BF3F6E", "#A63856"],
        // WHITE
        granite: ["#D9D8D7", "#BFBFBD", "#403F3E", "#A6A29F"],
        moonstone: ["#F2F2F2", "#F2CCB6", "#A39FBF", "#6F618C", "#8C6983"],
        // BLACK
        crystallizedLavaRock: [
          "#65498C",
          "#BFB965",
          "#260101",
          "#404040",
          "#0D0D0D",
        ],
        onyx: ["#8C8C8C", "#595959", "#3B3B40", "#0D0D0D"],
        // BROWN
        bronzite: ["#BF7E45", "#A66B49", "#8C5E4D", "#592C22"],
        brick: ["#BF814B", "#8C4C27", "#A64F03", "#401E01", "#260F01"],
      },
      currentColor: 'emerald',
    }

    getters = {
      currentColor: (state) => {
        return state.currentColor
      }
    }

    mutations = {
      setBackgroundColor: jest.fn(),
    }

    store = new Vuex.Store({
      modules: {
        general: {
          namespaced: true,
          state,
          getters,
          mutations,
        },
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

  it("Snapshot - Color Picker - Default Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  /* it("Snapshot - Color Picker - Jasper Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Ruby Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Amber Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Carnelian Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Dissonant Diamond Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Agate Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Citrine Amethyst Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Emerald Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Opal Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Blue Topaz Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Lapis Lazuli Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Sapphire Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Amethyst Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Alexandrite Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Rose Quartz Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Tourmaline Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Granite Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Moonstone Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Crystallized Lava Rock Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Onyx Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Bronzite Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Color Picker - Brick Selection", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Click & Keydown - Color Picker - Jasper Selection", () => {
  });

  it("Click & Keydown - Color Picker - Ruby Selection", () => {
  });

  it("Click & Keydown - Color Picker - Amber Selection", () => {
  });

  it("Click & Keydown - Color Picker - Carnelian Selection", () => {
  });

  it("Click & Keydown - Color Picker - Dissonant Diamond Selection", () => {
  });

  it("Click & Keydown - Color Picker - Agate Selection", () => {
  });

  it("Click & Keydown - Color Picker - Citrine Amethyst Selection", () => {
  });

  it("Click & Keydown - Color Picker - Emerald Selection", () => {
  });

  it("Click & Keydown - Color Picker - Opal Selection", () => {
  });

  it("Click & Keydown - Color Picker - Blue Topaz Selection", () => {
  });

  it("Click & Keydown - Color Picker - Lapis Lazuli Selection", () => {
  });

  it("Click & Keydown - Color Picker - Sapphire Selection", () => {
  });

  it("Click & Keydown - Color Picker - Amethyst Selection", () => {
  });

  it("Click & Keydown - Color Picker - Alexandrite Selection", () => {
  });

  it("Click & Keydown - Color Picker - Rose Quartz Selection", () => {
  });

  it("Click & Keydown - Color Picker - Tourmaline Selection", () => {
  });

  it("Click & Keydown - Color Picker - Granite Selection", () => {
  });

  it("Click & Keydown - Color Picker - Moonstone Selection", () => {
  });

  it("Click & Keydown - Color Picker - Crystallized Lava Rock Selection", () => {
  });

  it("Click & Keydown - Color Picker - Onyx Selection", () => {
  });

  it("Click & Keydown - Color Picker - Bronzite Selection", () => {
  });

  it("Click & Keydown - Color Picker - Brick Selection", () => {}); */
});
