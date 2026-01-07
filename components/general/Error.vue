<template>
    <div class="bg-dark_turqoise">
      <div
        class="container relative overflow-hidden flex sm:flex-row flex-col sm:justify-between justify-center items-center min-h-screen w-full"
      >
        <div
          class="left-col flex flex-col sm:items-baseline items-center justify-center"
        >
          <h1 class="!text-white font-medium">{{ t("general.notFound") }}</h1>
          <div class="not-found-text">
            <p>{{ t("general.sorry.part1") }}</p>
            <br /><br />
            <p>{{ t("general.sorry.part2") }}</p>
            <br /><br />
            <p>
              {{ t("general.sorry.part3") }}
              <a href="mailto:info@bdtronic.de">info@bdtronic.de</a>
            </p>
            <br /><br />
            <p @click="handleError()">
              {{ t("general.backTo") }} <a :href="`/${locale}`">Home Page</a>
            </p>
          </div>
        </div>
        <div
          class="right-col flex flex-col items-center justify-center sm:mt-0 mt-4"
        >
          <img
            class="rotate-12 lg:w-full sm:w-14 w-12"
            src="~/assets/img/question_mark.png"
            alt=""
          />
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  const { t, locale } = useI18n();
  const handleError = () => clearError();
  </script>
  
  <style scoped lang="scss">
  .container {
    a {
      color: $orange;
    }
    p {
      color: white;
    }
    .left-col {
      .link {
        a {
          padding-bottom: 2px;
          &:hover {
            color: white;
            border-bottom: 1px solid $orange;
            transition: all 1s ease-out;
          }
        }
      }
      .not-found-text {
        line-height: 1.6;
        a {
          color: $orange;
          transition: all 0.4s;
          &:hover {
            color: white;
          }
        }
      }
    }
    .right-col {
      img {
        transform: rotate(10deg);
      }
    }
  }
  </style>
  