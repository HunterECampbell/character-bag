import { shallowMount, createLocalVue } from "@vue/test-utils";

import ResetPassword from "@/views/ResetPassword.vue";

const localVue = createLocalVue();

describe("Reset Password Page", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(ResetPassword, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      stubs: ["mdicon", "ResetPasswordIcon"],
    });
  });

  it("Snapshot - Reset Password Page", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Username Matches Password", async () => {
    wrapper.vm.username = "test";
    wrapper.vm.password = "test";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Username Does Not Match Password", async () => {
    wrapper.vm.username = "test";
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Email Matches Password", async () => {
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "test@test.com";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Email Does Not Match Password", async () => {
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Username and Email Matches Password", async () => {
    wrapper.vm.username = "test@test.com";
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "test@test.com";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Username Matches Password but Email Does Not", async () => {
    wrapper.vm.username = "test";
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "test";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Email Matches Password but Username Does Not", async () => {
    wrapper.vm.username = "pass";
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "test@test.com";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Username and Email Does Not Match Password", async () => {
    wrapper.vm.username = "test";
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password is Cased", async () => {
    wrapper.vm.password = "Pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password is Not Cased", async () => {
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password is >= Eight (8) Characters Long", async () => {
    wrapper.vm.password = "passpass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password is < Eight (8) Characters Long", async () => {
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: {space}", async () => {
    wrapper.vm.password = " ";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: ~", async () => {
    wrapper.vm.password = "~";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: `", async () => {
    wrapper.vm.password = "`";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: !", async () => {
    wrapper.vm.password = "!";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: @", async () => {
    wrapper.vm.password = "@";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: #", async () => {
    wrapper.vm.password = "#";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: $", async () => {
    wrapper.vm.password = "$";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: %", async () => {
    wrapper.vm.password = "%";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: ^", async () => {
    wrapper.vm.password = "^";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: &", async () => {
    wrapper.vm.password = "&";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: *", async () => {
    wrapper.vm.password = "*";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: (", async () => {
    wrapper.vm.password = "(";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: )", async () => {
    wrapper.vm.password = ")";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: _", async () => {
    wrapper.vm.password = "_";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: -", async () => {
    wrapper.vm.password = "-";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: +", async () => {
    wrapper.vm.password = "+";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: =", async () => {
    wrapper.vm.password = "=";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: {", async () => {
    wrapper.vm.password = "{";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: [", async () => {
    wrapper.vm.password = "[";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: }", async () => {
    wrapper.vm.password = "}";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: ]", async () => {
    wrapper.vm.password = "]";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: |", async () => {
    wrapper.vm.password = "|";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: \\", async () => {
    wrapper.vm.password = "\\";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: :", async () => {
    wrapper.vm.password = ":";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: ;", async () => {
    wrapper.vm.password = ";";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it('Snapshot - Password Contains Special Character: "', async () => {
    wrapper.vm.password = '"';
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: '", async () => {
    wrapper.vm.password = "'";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: <", async () => {
    wrapper.vm.password = "<";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: ,", async () => {
    wrapper.vm.password = ",";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: >", async () => {
    wrapper.vm.password = ">";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: .", async () => {
    wrapper.vm.password = ".";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: ?", async () => {
    wrapper.vm.password = "?";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains Special Character: /", async () => {
    wrapper.vm.password = "/";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Does Not Contain a Special Character", async () => {
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password and Confirm Password Match", async () => {
    wrapper.vm.password = "pass";
    wrapper.vm.confirmPassword = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password and Confirm Password Do Not Match", async () => {
    wrapper.vm.password = "pass";
    wrapper.vm.confirmPassword = "test";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Contains a Number", async () => {
    wrapper.vm.password = "pass1";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Password Does Not Contain a Number", async () => {
    wrapper.vm.password = "pass";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Everything is Valid", async () => {
    wrapper.vm.username = "test";
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "PassPass1!";
    wrapper.vm.confirmPassword = "PassPass1!";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();
    expect(wrapper).toMatchSnapshot();
  });

  it("Show Password - Toggles", async () => {
    expect(wrapper.vm.showPassword).toBe(false);
    wrapper.findAll(".show-password-button").at(0).trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.showPassword).toBe(true);
    wrapper.findAll(".show-password-button").at(0).trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.showPassword).toBe(false);
  });

  it("Show Confirm Password - Toggles", async () => {
    expect(wrapper.vm.showPassword).toBe(false);
    wrapper.findAll(".show-password-button").at(1).trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.showConfirmPassword).toBe(true);
    wrapper.findAll(".show-password-button").at(1).trigger("click");
    await wrapper.vm.$nextTick();
    expect(wrapper.vm.showConfirmPassword).toBe(false);
  });

  it("Reset Password Button - Enabled & Disabled", async () => {
    expect(
      wrapper.find("#reset-password-page-reset-password-button").attributes()
        .disabled
    ).toBe("disabled");

    wrapper.vm.username = "test";
    wrapper.vm.email = "test@test.com";
    wrapper.vm.password = "PassPass1!";
    wrapper.vm.confirmPassword = "PassPass1!";
    wrapper.vm.checkValidation();
    await wrapper.vm.$nextTick();

    expect(
      wrapper.find("#reset-password-page-reset-password-button").attributes()
        .disabled
    ).toBe(undefined);
  });

  // TODO: it("Reset Password Button - Calls Backend", async () => {});
});
