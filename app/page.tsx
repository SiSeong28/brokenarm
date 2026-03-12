"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PhotoGrid from "@/components/PhotoGrid";
import ImageModal from "@/components/ImageModal";
import Footer from "@/components/Footer";

const info = {
  name: "요골 머리 골절",
  tagline: "팔꿈치 골절의 올바른 이해와 회복 가이드",
  greeting: "요골 머리 골절이란?",
  description:
    "팔꿈치 관절을 구성하는 요골(橈骨)의 머리 부분에 발생하는 골절입니다. 낙상 시 팔을 뻗어 바닥을 짚는 과정에서 충격이 팔꿈치로 전달되어 주로 발생하며, 성인 팔꿈치 골절의 약 33%를 차지합니다. 중증도에 따라 보존적 치료 또는 수술적 치료가 결정되며, 조기 재활 운동이 관절 강직 예방의 핵심입니다.",
  highlights: [
    "성인 팔꿈치 골절의 약 33%를 차지하는 흔한 골절",
    "Mason 분류법(Type I~IV)에 따라 치료 방향 결정",
    "조기 재활 운동이 관절 강직 및 기능 손실 예방에 필수",
  ],
  contact: "info@radialhead-guide.kr",
};

const images = {
  hero: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1920&q=80",
  profile: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=600&q=80",
  classification: [
    {
      src: "https://images.unsplash.com/photo-1585842378054-ee2e52f94ba2?w=800&q=80",
      alt: "Mason Type I",
      caption: "Type I — 비전위 골절. 골편 이동 없음. 부목 고정 후 보존적 치료",
    },
    {
      src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
      alt: "Mason Type II",
      caption: "Type II — 부분 전위 골절. 골편 크기·전위 정도에 따라 수술 여부 결정",
    },
    {
      src: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=800&q=80",
      alt: "Mason Type III",
      caption: "Type III — 분쇄 골절. 요골 머리 전체 파괴. 수술적 치료 필요",
    },
    {
      src: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=800&q=80",
      alt: "Mason Type IV",
      caption: "Type IV — 팔꿈치 탈구 동반. 응급 정복 및 수술적 치료 필요",
    },
  ],
  recovery: [
    {
      src: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=800&q=80",
      alt: "급성기",
      caption: "급성기 (0~2주) — 부목 고정, 냉찜질, 소염진통제로 통증·부기 조절",
    },
    {
      src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
      alt: "재활기",
      caption: "재활기 (2~8주) — 굴곡·신전·전완 회전 운동으로 관절 가동 범위 회복",
    },
    {
      src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80",
      alt: "근력 강화기",
      caption: "근력 강화기 (8주~3개월) — 저항 운동으로 근력 회복 및 일상·스포츠 복귀",
    },
  ],
};

export default function Home() {
  const [modalImage, setModalImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  const handlePhotoClick = (photo: { src: string; alt: string; caption?: string }) => {
    setModalImage(photo);
  };

  const handleCloseModal = () => {
    setModalImage(null);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <HeroSection
        name={info.name}
        tagline={info.tagline}
        backgroundImage={images.hero}
      />

      <AboutSection
        profileImage={images.profile}
        greeting={info.greeting}
        description={info.description}
        highlights={info.highlights}
      />

      <PhotoGrid
        id="classification"
        title="Mason 분류"
        subtitle="골절 유형에 따른 중증도 및 치료 방향"
        photos={images.classification}
        onPhotoClick={handlePhotoClick}
      />

      <div className="bg-white">
        <PhotoGrid
          id="recovery"
          title="회복 단계"
          subtitle="단계별 치료와 재활 과정"
          photos={images.recovery}
          onPhotoClick={handlePhotoClick}
        />
      </div>

      <Footer
        name={info.name}
        email={info.contact}
      />

      <ImageModal
        isOpen={modalImage !== null}
        imageSrc={modalImage?.src || ""}
        imageAlt={modalImage?.alt || ""}
        caption={modalImage?.caption}
        onClose={handleCloseModal}
      />
    </div>
  );
}
