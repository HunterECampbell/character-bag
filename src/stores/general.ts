import { defineStore } from 'pinia';
import trianglify from 'trianglify';

export const useGeneralStore = defineStore('general', {
  state: () => {
    return {
      alertMessage: '',
      colorArrays: {
        // RED
        jasper: ['#D9A3AC', '#A63737', '#730202', '#BF2011'],
        ruby: ['#7C3F3C', '#C23339', '#640F0A', '#A01A14', '#43080A'],

        // ORANGE
        amber: ['#F2B705', '#D98E04', '#D97904', '#BF4904', '#A62103'],
        carnelian: ['#F2E2CE', '#F2BF91', '#F2845C', '#A67E76', '#BF4C41'],
        dissonantDiamond: ['#EAEB9B', '#687F85', '#A43D39', '#E8AF6B', '#DA4271'],

        // YELLOW
        agate: ['#7698A6', '#F2BE5C', '#F29C50', '#F2D5C4', '#734B43'],
        citrineAmethyst: ['#9144A6', '#F2D377', '#BFA834', '#736002'],

        // GREEN
        emerald: ['#05F240', '#04BF45', '#038C33', '#025928', '#014029'],
        opal: ['#F2C4B3', '#F2EDA0', '#05F29B', '#82D9C9', '#05F2C7'],

        // BLUE
        blueTopaz: ['#9BF2EA', '#80E7F2', '#77C7D9', '#2D6673'],
        lapisLazuli: ['#F0CE35', '#8382FF', '#3535F0', '#1414A3'],
        sapphire: ['#05C7F2', '#0468BF', '#0455BF', '#023059', '#011126'],

        // PURPLE
        moonstone: ['#F2F2F2', '#F2CCB6', '#A39FBF', '#6F618C', '#8C6983'],
        amethyst: ['#D4B4D9', '#B988BF', '#7D458C', '#532259'],
        alexandrite: ['#67DAC9', '#DD53A3', '#812170', '#C2B6FD', '#35758C'],

        // PINK
        roseQuartz: ['#F2F2F2', '#F2BDBD', '#F2B3BF', '#F28D8D', '#F2808A'],
        tourmaline: ['#73672F', '#F2F2F2', '#BF959D', '#BF3F6E', '#A63856'],

        // BROWN
        tigersEye: [
          '#734B02',
          '#040002',
          '#F2C46D',
          '#3D1309',
          '#D9A05B',
          '#A67458',
          '#D9D9D9',
          '#8C5C4A',
        ],
        bronzite: ['#BF7E45', '#A66B49', '#8C5E4D', '#592C22'],

        // WHITE
        cacholong: ['#BFBC8E', '#BFBFBF', '#A69F94', '#F2F2F2', '#595959'],
        cabochon: ['#BECAC0', '#5C6568', '#E8E6DA', '#798C89', '#384043'],

        // BLACK
        onyx: ['#364959', '#171F26', '#070B0D'],
        obsidian: ['#3E1F6C', '#201736', '#100B16', '#020103'],
      },
      currentColor: '',
      isLoading: false,
      showAlertErrorState: false,
      showAlertSuccess: false,
    };
  },

  getters: {
    alertMessageGetter: (state) => state.alertMessage,
    currentColorGetter: (state) => state.currentColor,
    isLoadingGetter: (state) => state.isLoading,
    showAlertErrorGetter: (state) => state.showAlertErrorState,
    showAlertSuccessGetter: (state) => state.showAlertSuccess,
  },

  actions: {
    setBackgroundColor(
      args: { color: string; testing?: boolean; forceUpdate?: boolean } = {
        color: 'emerald',
        testing: false,
        forceUpdate: false,
      },
    ) {
      if (!args.testing) {
        const pattern = trianglify({
          cellSize: 125,
          variance: 0.75,
          xColors: ['white', '#999999'],
          colorFunction: trianglify.colorFunctions.interpolateLinear(1),
          strokeWidth: 5,
          fill: false,
          width:
            document.documentElement.clientWidth > 0 ? document.documentElement.clientWidth : 1920,
          height:
            document.documentElement.clientHeight > 0
              ? document.documentElement.clientHeight
              : 1080,
        });

        // Replace old canvases
        let oldCanvasChild = null;
        document.body.childNodes.forEach((node) => {
          if (node.nodeName === 'CANVAS') oldCanvasChild = node;
        });
        if (oldCanvasChild && args.forceUpdate) {
          document.body.removeChild(oldCanvasChild);
          document.body.appendChild(pattern.toCanvas());
        }
        if (oldCanvasChild === null) document.body.appendChild(pattern.toCanvas());

        document.documentElement.className = args.color;
      }
      this.currentColor = args.color ?? 'emerald';
    },
    setElementBackgroundColor(
      args: {
        element: HTMLElement | null;
        elementIndex: number;
        size: number;
        testing?: boolean;
      } = {
        element: null,
        elementIndex: 0,
        size: 0,
        testing: false,
      },
    ) {
      const elementSize = args.element?.getBoundingClientRect() || { height: 0, width: 0 };
      type colorArrayKey = keyof typeof this.colorArrays;

      if (!args.testing && args.element !== null) {
        const pattern = trianglify({
          cellSize: 60,
          variance: 0.75,
          xColors: this.colorArrays[
            (args.element.classList[args.elementIndex] as colorArrayKey) ?? 'emerald'
          ]
            ? this.colorArrays[
                (args.element.classList[args.elementIndex] as colorArrayKey) ?? 'emerald'
              ]
            : this.colorArrays.emerald,
          width: args.size || elementSize.width,
          height: args.size || elementSize.height,
        });

        // Replace old canvases
        let oldCanvasChild = null;
        args.element?.childNodes.forEach((node) => {
          if (node.nodeName === 'CANVAS') oldCanvasChild = node;
        });
        if (oldCanvasChild === null) args.element.appendChild(pattern.toCanvas());
        // Required to update the background on a reordered element.
        else args.element.replaceChild(pattern.toCanvas(), oldCanvasChild);

        args.element.classList.add(args.element.classList[2]);
      }
    },
    setIsLoading(value: boolean) {
      this.isLoading = value;
    },
    showAlertError(message: string) {
      this.alertMessage = message;
      this.showAlertErrorState = true;

      setTimeout(() => {
        this.showAlertErrorState = false;
      }, 7000);
    },
    showAlertSuccess(message: string) {
      this.alertMessage = message;
      this.showAlertErrorState = true;

      setTimeout(() => {
        this.showAlertErrorState = false;
      }, 7000);
    },
  },
});
